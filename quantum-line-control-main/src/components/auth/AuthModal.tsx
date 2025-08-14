import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Shield, User, Lock, Mail, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup' | 'pending'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (mode === 'login') {
        const { error } = await signIn(email, password);
        if (!error) {
          onClose();
        }
      } else if (mode === 'signup') {
        const { error } = await signUp(email, password, fullName);
        if (!error) {
          setMode('pending');
        }
      }
    } catch (error) {
      console.error('Auth error:', error);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setFullName('');
    setShowPassword(false);
    setMode('login');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md bg-stark-900/95 border-arc-reactor/30 backdrop-blur-xl">
        <DialogHeader className="text-center space-y-4">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="mx-auto w-16 h-16 bg-gradient-tech rounded-full flex items-center justify-center"
          >
            <Shield className="w-8 h-8 text-primary-foreground" />
          </motion.div>
          
          <DialogTitle className="text-2xl font-stark text-primary text-glow">
            {mode === 'login' && "Acesso Restrito"}
            {mode === 'signup' && "Criar Conta"}
            {mode === 'pending' && "Aguardando Aprovação"}
          </DialogTitle>
          
          <motion.p 
            className="text-muted-foreground font-code text-sm"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {mode === 'login' && "Acesse agora como admin"}
            {mode === 'signup' && "Preencha os dados para criar sua conta"}
            {mode === 'pending' && "Muito bom! Agora é só aguardar o Geovane liberar seu acesso."}
          </motion.p>
        </DialogHeader>

        <div className="space-y-6 pt-4">
          <AnimatePresence mode="wait">
            {mode === 'login' && (
              <motion.form
                key="login"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground font-code">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-stark-800/50 border-arc-reactor/30 focus:border-arc-reactor text-foreground"
                    placeholder="admin@stark.com"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-foreground font-code">
                    <Lock className="w-4 h-4 inline mr-2" />
                    Senha
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-stark-800/50 border-arc-reactor/30 focus:border-arc-reactor text-foreground pr-10"
                      placeholder="••••••••"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-3 pt-4">
                  <Button
                    type="submit"
                    className="w-full"
                    variant="stark"
                    disabled={loading}
                  >
                    {loading ? (
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    ) : (
                      <Shield className="w-4 h-4 mr-2" />
                    )}
                    Entrar como Admin
                  </Button>

                  <Button
                    type="button"
                    variant="tech"
                    className="w-full"
                    onClick={() => setMode('signup')}
                  >
                    <User className="w-4 h-4 mr-2" />
                    Criar Conta
                  </Button>
                </div>
              </motion.form>
            )}

            {mode === 'signup' && (
              <motion.form
                key="signup"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-foreground font-code">
                    <User className="w-4 h-4 inline mr-2" />
                    Nome Completo
                  </Label>
                  <Input
                    id="fullName"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="bg-stark-800/50 border-arc-reactor/30 focus:border-arc-reactor text-foreground"
                    placeholder="Tony Stark"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground font-code">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-stark-800/50 border-arc-reactor/30 focus:border-arc-reactor text-foreground"
                    placeholder="seu.email@empresa.com"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-foreground font-code">
                    <Lock className="w-4 h-4 inline mr-2" />
                    Senha
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-stark-800/50 border-arc-reactor/30 focus:border-arc-reactor text-foreground pr-10"
                      placeholder="••••••••"
                      required
                      minLength={6}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-3 pt-4">
                  <Button
                    type="submit"
                    className="w-full"
                    variant="stark"
                    disabled={loading}
                  >
                    {loading ? (
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    ) : (
                      <User className="w-4 h-4 mr-2" />
                    )}
                    Criar Conta
                  </Button>

                  <Button
                    type="button"
                    variant="tech"
                    className="w-full"
                    onClick={() => setMode('login')}
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    Voltar ao Login
                  </Button>
                </div>
              </motion.form>
            )}

            {mode === 'pending' && (
              <motion.div
                key="pending"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="text-center space-y-6"
              >
                <motion.div
                  className="w-20 h-20 mx-auto bg-gradient-tech rounded-full flex items-center justify-center"
                  animate={{ 
                    boxShadow: [
                      '0 0 20px rgb(0, 255, 255, 0.3)',
                      '0 0 40px rgb(0, 255, 255, 0.6)',
                      '0 0 20px rgb(0, 255, 255, 0.3)'
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <User className="w-10 h-10 text-primary-foreground" />
                </motion.div>

                <div className="space-y-2">
                  <h3 className="text-lg font-stark text-primary text-glow">
                    Conta Criada com Sucesso!
                  </h3>
                  <p className="text-sm text-muted-foreground font-code">
                    Seu acesso está pendente de aprovação pelo administrador.
                    Você receberá uma notificação quando for liberado.
                  </p>
                </div>

                <Button
                  variant="tech"
                  className="w-full"
                  onClick={handleClose}
                >
                  Entendi
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}