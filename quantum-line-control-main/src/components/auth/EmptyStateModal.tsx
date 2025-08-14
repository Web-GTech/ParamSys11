import React from 'react';
import { motion } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Database, Zap, Settings } from 'lucide-react';

interface EmptyStateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenConfig: () => void;
}

export function EmptyStateModal({ isOpen, onClose, onOpenConfig }: EmptyStateModalProps) {
  const particles = Array.from({ length: 15 }, (_, i) => i);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg bg-stark-900/95 border-arc-reactor/30 backdrop-blur-xl overflow-hidden">
        {/* Animated particles background */}
        <div className="absolute inset-0 overflow-hidden">
          {particles.map((i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-arc-reactor rounded-full"
              initial={{
                x: Math.random() * 400,
                y: Math.random() * 400,
                opacity: 0
              }}
              animate={{
                x: Math.random() * 400,
                y: Math.random() * 400,
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
            />
          ))}
        </div>

        <DialogHeader className="text-center space-y-6 relative z-10">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, type: "spring" }}
            className="mx-auto relative"
          >
            <div className="w-24 h-24 bg-gradient-tech rounded-full flex items-center justify-center relative">
              <Database className="w-12 h-12 text-primary-foreground" />
              
              {/* Pulsing rings */}
              <motion.div
                className="absolute inset-0 border-2 border-arc-reactor rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0, 0.8] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                className="absolute inset-0 border-2 border-stark-gold rounded-full"
                animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              />
            </div>
          </motion.div>
          
          <div className="space-y-3">
            <DialogTitle className="text-3xl font-stark text-primary text-glow">
              Sistema Inicializando
            </DialogTitle>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-2"
            >
              <p className="text-lg text-stark-gold font-code">
                JARVIS Online
              </p>
              <p className="text-sm text-muted-foreground font-code">
                Nenhuma linha de produção criada
              </p>
            </motion.div>
          </div>
        </DialogHeader>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-6 pt-6 relative z-10"
        >
          <div className="text-center space-y-3">
            <motion.div
              className="flex items-center justify-center gap-2 text-foreground/80"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Zap className="w-5 h-5 text-arc-reactor" />
              <span className="font-code text-sm">Sistema aguardando configuração</span>
              <Zap className="w-5 h-5 text-arc-reactor" />
            </motion.div>
            
            <p className="text-muted-foreground text-sm font-code max-w-md mx-auto">
              O sistema está online e operacional. Configure linhas de produção, 
              equipamentos e parâmetros para começar o monitoramento.
            </p>
          </div>

          <div className="space-y-3">
            <Button
              onClick={onOpenConfig}
              variant="stark"
              className="w-full"
              size="lg"
            >
              <Settings className="w-5 h-5 mr-2" />
              Acessar Configurações
            </Button>

            <Button
              onClick={onClose}
              variant="tech"
              className="w-full"
            >
              Continuar Visualizando
            </Button>
          </div>

          {/* Scan line effect */}
          <motion.div
            className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-arc-reactor to-transparent"
            animate={{ y: [-20, 400] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}