-- ParamSys11 Database Schema
-- Complete SQL script for recreating the database structure

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create enum for user roles
CREATE TYPE public.user_role AS ENUM ('admin', 'user');

-- Create profiles table for additional user information
CREATE TABLE public.profiles (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    full_name TEXT,
    role user_role NOT NULL DEFAULT 'user',
    approved BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create recipes table
CREATE TABLE public.recipes (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    created_by UUID NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create parameters table
CREATE TABLE public.parameters (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    unit TEXT,
    min_value DECIMAL,
    max_value DECIMAL,
    target_value DECIMAL,
    description TEXT,
    created_by UUID NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create equipment table
CREATE TABLE public.equipment (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    type TEXT NOT NULL,
    line_id TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'offline',
    last_value DECIMAL,
    unit TEXT,
    target_value DECIMAL,
    description TEXT,
    created_by UUID NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,
    is_active BOOLEAN NOT NULL DEFAULT true,
    last_update TIMESTAMP WITH TIME ZONE DEFAULT now(),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create recipe_parameters junction table
CREATE TABLE public.recipe_parameters (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    recipe_id UUID NOT NULL REFERENCES public.recipes(id) ON DELETE CASCADE,
    parameter_id UUID NOT NULL REFERENCES public.parameters(id) ON DELETE CASCADE,
    value DECIMAL NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    UNIQUE(recipe_id, parameter_id)
);

-- Create equipment_parameters junction table
CREATE TABLE public.equipment_parameters (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    equipment_id UUID NOT NULL REFERENCES public.equipment(id) ON DELETE CASCADE,
    parameter_id UUID NOT NULL REFERENCES public.parameters(id) ON DELETE CASCADE,
    current_value DECIMAL,
    target_value DECIMAL,
    last_updated TIMESTAMP WITH TIME ZONE DEFAULT now(),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    UNIQUE(equipment_id, parameter_id)
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.parameters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.equipment ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recipe_parameters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.equipment_parameters ENABLE ROW LEVEL SECURITY;

-- Create security definer function to get current user role
CREATE OR REPLACE FUNCTION public.get_current_user_role()
RETURNS user_role AS $$
  SELECT role FROM public.profiles WHERE user_id = auth.uid();
$$ LANGUAGE SQL SECURITY DEFINER STABLE SET search_path = '';

-- Create security definer function to check if user is approved admin
CREATE OR REPLACE FUNCTION public.is_approved_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE user_id = auth.uid() 
    AND role = 'admin' 
    AND approved = true
  );
$$ LANGUAGE SQL SECURITY DEFINER STABLE SET search_path = '';

-- Profiles policies
CREATE POLICY "Users can view their own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Anyone can create profile" ON public.profiles
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Approved admins can view all profiles" ON public.profiles
    FOR SELECT USING (public.is_approved_admin());

CREATE POLICY "Approved admins can update all profiles" ON public.profiles
    FOR UPDATE USING (public.is_approved_admin());

-- Recipes policies
CREATE POLICY "Anyone can view active recipes" ON public.recipes
    FOR SELECT USING (is_active = true);

CREATE POLICY "Approved admins can manage recipes" ON public.recipes
    FOR ALL USING (public.is_approved_admin());

-- Parameters policies
CREATE POLICY "Anyone can view active parameters" ON public.parameters
    FOR SELECT USING (is_active = true);

CREATE POLICY "Approved admins can manage parameters" ON public.parameters
    FOR ALL USING (public.is_approved_admin());

-- Equipment policies
CREATE POLICY "Anyone can view active equipment" ON public.equipment
    FOR SELECT USING (is_active = true);

CREATE POLICY "Approved admins can manage equipment" ON public.equipment
    FOR ALL USING (public.is_approved_admin());

-- Recipe parameters policies
CREATE POLICY "Anyone can view recipe parameters" ON public.recipe_parameters
    FOR SELECT USING (true);

CREATE POLICY "Approved admins can manage recipe parameters" ON public.recipe_parameters
    FOR ALL USING (public.is_approved_admin());

-- Equipment parameters policies
CREATE POLICY "Anyone can view equipment parameters" ON public.equipment_parameters
    FOR SELECT USING (true);

CREATE POLICY "Approved admins can manage equipment parameters" ON public.equipment_parameters
    FOR ALL USING (public.is_approved_admin());

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = '';

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_recipes_updated_at
    BEFORE UPDATE ON public.recipes
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_parameters_updated_at
    BEFORE UPDATE ON public.parameters
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_equipment_updated_at
    BEFORE UPDATE ON public.equipment
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

-- Create function to handle new user registration
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (user_id, email, full_name)
    VALUES (
        NEW.id, 
        NEW.email,
        COALESCE(NEW.raw_user_meta_data ->> 'full_name', NEW.email)
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = '';

-- Create trigger for automatic profile creation
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_new_user();

-- Insert seed data (examples)
-- Note: These will be inserted after first user registration

-- Sample parameters
-- INSERT INTO public.parameters (name, unit, min_value, max_value, target_value, description, created_by) 
-- VALUES 
-- ('Temperature', '°C', 0, 100, 25, 'Operating temperature', <first_admin_user_id>),
-- ('Pressure', 'bar', 0, 10, 5, 'System pressure', <first_admin_user_id>),
-- ('Flow Rate', 'L/min', 0, 1000, 500, 'Liquid flow rate', <first_admin_user_id>);

-- Sample recipes
-- INSERT INTO public.recipes (name, description, created_by)
-- VALUES 
-- ('Default Recipe', 'Standard production recipe', <first_admin_user_id>),
-- ('High Temp Recipe', 'Recipe for high temperature operations', <first_admin_user_id>);

-- Sample equipment
-- INSERT INTO public.equipment (name, type, line_id, status, description, created_by)
-- VALUES 
-- ('Reactor A1', 'Reactor', 'LINE_1', 'online', 'Main production reactor', <first_admin_user_id>),
-- ('Pump B2', 'Pump', 'LINE_1', 'online', 'Primary circulation pump', <first_admin_user_id>),
-- ('Sensor C3', 'Sensor', 'LINE_1', 'online', 'Temperature monitoring sensor', <first_admin_user_id>);

-- End of schema