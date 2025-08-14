import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Settings, 
  Database, 
  Cpu, 
  Zap, 
  Plus, 
  Users,
  LogOut,
  Shield
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { RecipeManager } from './RecipeManager';
import { ParameterManager } from './ParameterManager';
import { EquipmentManager } from './EquipmentManager';
import { UserManager } from './UserManager';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const { profile, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-stark-950/95 backdrop-blur-xl z-50 overflow-y-auto"
      >
        <div className="min-h-screen p-4">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="max-w-7xl mx-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-8 p-6 bg-stark-900/50 rounded-xl border border-arc-reactor/30">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-tech rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-2xl font-stark text-primary text-glow">
                    Painel Administrativo
                  </h1>
                  <p className="text-muted-foreground font-code">
                    Bem-vindo, {profile?.full_name || profile?.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  variant="tech"
                  onClick={handleSignOut}
                  className="gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Sair
                </Button>
                <Button
                  variant="outline"
                  onClick={onClose}
                  className="gap-2"
                >
                  Fechar
                </Button>
              </div>
            </div>

            {/* Content */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-5 bg-stark-900/50 border border-arc-reactor/30">
                <TabsTrigger value="overview" className="gap-2">
                  <Settings className="w-4 h-4" />
                  Visão Geral
                </TabsTrigger>
                <TabsTrigger value="recipes" className="gap-2">
                  <Database className="w-4 h-4" />
                  Receitas
                </TabsTrigger>
                <TabsTrigger value="parameters" className="gap-2">
                  <Zap className="w-4 h-4" />
                  Parâmetros
                </TabsTrigger>
                <TabsTrigger value="equipment" className="gap-2">
                  <Cpu className="w-4 h-4" />
                  Equipamentos
                </TabsTrigger>
                <TabsTrigger value="users" className="gap-2">
                  <Users className="w-4 h-4" />
                  Usuários
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                  <Card className="bg-stark-900/50 border-arc-reactor/30">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center gap-2 text-primary">
                        <Database className="w-5 h-5" />
                        Receitas
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-stark-gold">0</div>
                      <p className="text-muted-foreground text-sm">Receitas ativas</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-stark-900/50 border-arc-reactor/30">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center gap-2 text-primary">
                        <Zap className="w-5 h-5" />
                        Parâmetros
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-stark-gold">0</div>
                      <p className="text-muted-foreground text-sm">Parâmetros configurados</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-stark-900/50 border-arc-reactor/30">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center gap-2 text-primary">
                        <Cpu className="w-5 h-5" />
                        Equipamentos
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-stark-gold">0</div>
                      <p className="text-muted-foreground text-sm">Equipamentos online</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-stark-900/50 border-arc-reactor/30">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center gap-2 text-primary">
                        <Users className="w-5 h-5" />
                        Usuários
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-stark-gold">1</div>
                      <p className="text-muted-foreground text-sm">Usuários registrados</p>
                    </CardContent>
                  </Card>
                </motion.div>

                <Card className="bg-stark-900/50 border-arc-reactor/30">
                  <CardHeader>
                    <CardTitle className="text-xl text-primary">
                      Bem-vindo ao Sistema STARK
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Configure e gerencie todos os aspectos do sistema de monitoramento industrial.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-foreground/80">
                      Como administrador aprovado, você tem acesso completo a todas as funcionalidades:
                    </p>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <Database className="w-4 h-4 text-arc-reactor" />
                        Criar e gerenciar receitas de produção
                      </li>
                      <li className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-arc-reactor" />
                        Configurar parâmetros de processo
                      </li>
                      <li className="flex items-center gap-2">
                        <Cpu className="w-4 h-4 text-arc-reactor" />
                        Cadastrar e monitorar equipamentos
                      </li>
                      <li className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-arc-reactor" />
                        Gerenciar usuários e permissões
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="recipes">
                <RecipeManager />
              </TabsContent>

              <TabsContent value="parameters">
                <ParameterManager />
              </TabsContent>

              <TabsContent value="equipment">
                <EquipmentManager />
              </TabsContent>

              <TabsContent value="users">
                <UserManager />
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}