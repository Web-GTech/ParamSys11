import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Zap } from 'lucide-react';

export function ParameterManager() {
  const [parameters, setParameters] = useState([]);

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-stark text-primary text-glow">
            Gestão de Parâmetros
          </h2>
          <p className="text-muted-foreground font-code">
            Configure parâmetros de processo
          </p>
        </div>
        <Button variant="stark" className="gap-2">
          <Plus className="w-4 h-4" />
          Novo Parâmetro
        </Button>
      </div>

      {parameters.length === 0 ? (
        <Card className="bg-stark-900/50 border-arc-reactor/30">
          <CardContent className="flex flex-col items-center justify-center py-12 space-y-4">
            <div className="w-16 h-16 bg-gradient-tech rounded-full flex items-center justify-center">
              <Zap className="w-8 h-8 text-primary-foreground" />
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-lg font-stark text-primary">
                Nenhum parâmetro criado
              </h3>
              <p className="text-muted-foreground font-code max-w-md">
                Defina parâmetros como temperatura, pressão, vazão e outros
                valores importantes para o controle de processo.
              </p>
            </div>
            <Button variant="stark" className="gap-2">
              <Plus className="w-4 h-4" />
              Criar Primeiro Parâmetro
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Parameter cards will be rendered here */}
        </div>
      )}
    </motion.div>
  );
}