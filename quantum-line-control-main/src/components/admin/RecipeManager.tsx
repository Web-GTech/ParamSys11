import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Database, Edit, Trash2 } from 'lucide-react';

export function RecipeManager() {
  const [recipes, setRecipes] = useState([]);

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-stark text-primary text-glow">
            Gestão de Receitas
          </h2>
          <p className="text-muted-foreground font-code">
            Crie e gerencie receitas de produção
          </p>
        </div>
        <Button variant="stark" className="gap-2">
          <Plus className="w-4 h-4" />
          Nova Receita
        </Button>
      </div>

      {recipes.length === 0 ? (
        <Card className="bg-stark-900/50 border-arc-reactor/30">
          <CardContent className="flex flex-col items-center justify-center py-12 space-y-4">
            <div className="w-16 h-16 bg-gradient-tech rounded-full flex items-center justify-center">
              <Database className="w-8 h-8 text-primary-foreground" />
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-lg font-stark text-primary">
                Nenhuma receita criada
              </h3>
              <p className="text-muted-foreground font-code max-w-md">
                Comece criando sua primeira receita de produção.
                Defina parâmetros e valores ideais para diferentes processos.
              </p>
            </div>
            <Button variant="stark" className="gap-2">
              <Plus className="w-4 h-4" />
              Criar Primeira Receita
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Recipe cards will be rendered here */}
        </div>
      )}
    </motion.div>
  );
}