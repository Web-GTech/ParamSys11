import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Cpu } from 'lucide-react';

export function EquipmentManager() {
  const [equipment, setEquipment] = useState([]);

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-stark text-primary text-glow">
            Gestão de Equipamentos
          </h2>
          <p className="text-muted-foreground font-code">
            Cadastre e monitore equipamentos
          </p>
        </div>
        <Button variant="stark" className="gap-2">
          <Plus className="w-4 h-4" />
          Novo Equipamento
        </Button>
      </div>

      {equipment.length === 0 ? (
        <Card className="bg-stark-900/50 border-arc-reactor/30">
          <CardContent className="flex flex-col items-center justify-center py-12 space-y-4">
            <div className="w-16 h-16 bg-gradient-tech rounded-full flex items-center justify-center">
              <Cpu className="w-8 h-8 text-primary-foreground" />
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-lg font-stark text-primary">
                Nenhum equipamento cadastrado
              </h3>
              <p className="text-muted-foreground font-code max-w-md">
                Adicione equipamentos como reatores, bombas, sensores e 
                outros dispositivos para monitoramento em tempo real.
              </p>
            </div>
            <Button variant="stark" className="gap-2">
              <Plus className="w-4 h-4" />
              Adicionar Primeiro Equipamento
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Equipment cards will be rendered here */}
        </div>
      )}
    </motion.div>
  );
}