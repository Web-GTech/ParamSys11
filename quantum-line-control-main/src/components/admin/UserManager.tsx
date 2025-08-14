import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Shield, User, CheckCircle, XCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface Profile {
  id: string;
  user_id: string;
  email: string;
  full_name?: string;
  role: 'admin' | 'user';
  approved: boolean;
  created_at: string;
}

export function UserManager() {
  const [users, setUsers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setUsers(data || []);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast({
        title: "Erro",
        description: "Não foi possível carregar os usuários",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const updateUserApproval = async (userId: string, approved: boolean) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ approved })
        .eq('user_id', userId);

      if (error) throw error;

      setUsers(prev => prev.map(user => 
        user.user_id === userId ? { ...user, approved } : user
      ));

      toast({
        title: "Sucesso",
        description: `Usuário ${approved ? 'aprovado' : 'bloqueado'} com sucesso`,
        variant: "default"
      });
    } catch (error) {
      console.error('Error updating user approval:', error);
      toast({
        title: "Erro",
        description: "Não foi possível atualizar o usuário",
        variant: "destructive"
      });
    }
  };

  const updateUserRole = async (userId: string, role: 'admin' | 'user') => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ role })
        .eq('user_id', userId);

      if (error) throw error;

      setUsers(prev => prev.map(user => 
        user.user_id === userId ? { ...user, role } : user
      ));

      toast({
        title: "Sucesso",
        description: `Papel do usuário atualizado para ${role}`,
        variant: "default"
      });
    } catch (error) {
      console.error('Error updating user role:', error);
      toast({
        title: "Erro",
        description: "Não foi possível atualizar o papel do usuário",
        variant: "destructive"
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-arc-reactor border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground font-code">Carregando usuários...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-stark text-primary text-glow">
            Gestão de Usuários
          </h2>
          <p className="text-muted-foreground font-code">
            Gerencie usuários e permissões do sistema
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <Card key={user.id} className="bg-stark-900/50 border-arc-reactor/30">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-tech rounded-full flex items-center justify-center">
                  {user.role === 'admin' ? (
                    <Shield className="w-5 h-5 text-primary-foreground" />
                  ) : (
                    <User className="w-5 h-5 text-primary-foreground" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-stark text-primary truncate">
                    {user.full_name || 'Sem nome'}
                  </h3>
                  <p className="text-sm text-muted-foreground font-code truncate">
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <Badge 
                  variant={user.role === 'admin' ? 'default' : 'secondary'}
                  className="font-code"
                >
                  {user.role === 'admin' ? 'Admin' : 'Usuário'}
                </Badge>
                <Badge 
                  variant={user.approved ? 'default' : 'destructive'}
                  className="font-code"
                >
                  {user.approved ? 'Aprovado' : 'Pendente'}
                </Badge>
              </div>

              <div className="space-y-2">
                <div className="flex gap-2">
                  {!user.approved ? (
                    <Button
                      size="sm"
                      variant="stark"
                      onClick={() => updateUserApproval(user.user_id, true)}
                      className="flex-1 gap-1"
                    >
                      <CheckCircle className="w-3 h-3" />
                      Aprovar
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => updateUserApproval(user.user_id, false)}
                      className="flex-1 gap-1"
                    >
                      <XCircle className="w-3 h-3" />
                      Bloquear
                    </Button>
                  )}
                </div>

                <div className="flex gap-2">
                  {user.role === 'user' ? (
                    <Button
                      size="sm"
                      variant="tech"
                      onClick={() => updateUserRole(user.user_id, 'admin')}
                      className="flex-1 gap-1"
                    >
                      <Shield className="w-3 h-3" />
                      Tornar Admin
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateUserRole(user.user_id, 'user')}
                      className="flex-1 gap-1"
                    >
                      <User className="w-3 h-3" />
                      Tornar Usuário
                    </Button>
                  )}
                </div>
              </div>

              <div className="text-xs text-muted-foreground font-code">
                Criado em: {new Date(user.created_at).toLocaleDateString('pt-BR')}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {users.length === 0 && (
        <Card className="bg-stark-900/50 border-arc-reactor/30">
          <CardContent className="flex flex-col items-center justify-center py-12 space-y-4">
            <div className="w-16 h-16 bg-gradient-tech rounded-full flex items-center justify-center">
              <Users className="w-8 h-8 text-primary-foreground" />
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-lg font-stark text-primary">
                Nenhum usuário encontrado
              </h3>
              <p className="text-muted-foreground font-code max-w-md">
                Os usuários que se cadastrarem no sistema aparecerão aqui
                para aprovação e gerenciamento de permissões.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </motion.div>
  );
}