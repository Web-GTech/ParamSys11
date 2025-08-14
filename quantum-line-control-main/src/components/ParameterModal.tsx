import { motion, AnimatePresence } from "framer-motion"
import { X, TrendingUp, Clock, Target, BarChart3 } from "lucide-react"
import { Button } from "./ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog"

interface Parameter {
  name: string
  currentValue: number
  targetValue: number
  unit: string
  trend: 'up' | 'down' | 'stable'
  history: { time: string; value: number }[]
}

interface Equipment {
  id: string
  name: string
  parameters: Parameter[]
  lastUpdate: string
}

interface ParameterModalProps {
  equipment: Equipment | null
  isOpen: boolean
  onClose: () => void
}

export function ParameterModal({ equipment, isOpen, onClose }: ParameterModalProps) {
  if (!equipment) return null

  const trendColors = {
    up: 'text-accent',
    down: 'text-destructive',
    stable: 'text-muted-foreground'
  }

  const trendIcons = {
    up: '↗',
    down: '↘',
    stable: '→'
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden bg-gradient-surface border-2 border-primary/30 shadow-arc glass">
        <DialogHeader className="border-b border-border/50 pb-6">
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="font-stark text-3xl font-bold text-primary text-glow">
                {equipment.name}
              </DialogTitle>
              <p className="text-muted-foreground font-code tracking-wide">
                Real-time Parameters • Updated: {equipment.lastUpdate}
              </p>
            </div>
            <Button variant="glass" size="icon" onClick={onClose} className="hover:bg-destructive/20">
              <X className="h-5 w-5" />
            </Button>
          </div>
        </DialogHeader>

        <div className="overflow-y-auto max-h-[65vh] custom-scrollbar">
          <div className="grid gap-8 p-8">
            {/* Cards de parâmetros */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {equipment.parameters.map((param, index) => (
                <motion.div
                  key={param.name}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="rounded-xl border border-border bg-card/50 backdrop-blur-sm p-6 shadow-tech hover:shadow-arc transition-all duration-300 glass"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-stark text-base font-semibold text-foreground">
                      {param.name}
                    </h4>
                    <span className={`text-lg font-code ${trendColors[param.trend]}`}>
                      {trendIcons[param.trend]}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-baseline gap-2">
                      <span className="font-code text-2xl font-bold text-primary">
                        {param.currentValue.toFixed(1)}
                      </span>
                      <span className="text-sm text-muted-foreground font-code">
                        {param.unit}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground font-code">
                      <Target className="h-4 w-4" />
                      <span>Target: <span className="text-accent">{param.targetValue.toFixed(1)} {param.unit}</span></span>
                    </div>

                    {/* Barra de progresso Arc Reactor */}
                    <div className="w-full bg-muted/30 rounded-full h-3 overflow-hidden">
                      <motion.div
                        className="bg-gradient-arc h-3 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(100, (param.currentValue / param.targetValue) * 100)}%` }}
                        transition={{ duration: 1, delay: index * 0.2 }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Seção de gráficos (placeholder) */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.4 }}
              className="rounded-lg border border-border bg-card p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="h-5 w-5 text-primary" />
                <h3 className="font-tech text-lg font-semibold text-foreground">
                  Histórico de Parâmetros
                </h3>
              </div>

              {/* Gráfico placeholder */}
              <div className="h-64 rounded-lg bg-gradient-glow border border-primary/20 flex items-center justify-center">
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 text-primary mx-auto mb-2" />
                  <p className="font-tech text-primary">
                    Gráfico em tempo real
                  </p>
                  <p className="text-sm text-muted-foreground font-display">
                    Integração com dados do Supabase
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Logs de alterações */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.5 }}
              className="rounded-lg border border-border bg-card p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <Clock className="h-5 w-5 text-primary" />
                <h3 className="font-tech text-lg font-semibold text-foreground">
                  Log de Atividades
                </h3>
              </div>

              <div className="space-y-3">
                {/* Logs placeholder */}
                {[
                  { time: "14:32:15", action: "Parâmetro ajustado", user: "Admin", value: "Temperatura: 85.2°C" },
                  { time: "14:28:03", action: "Alerta resolvido", user: "Sistema", value: "Pressão normalizada" },
                  { time: "14:15:42", action: "Configuração alterada", user: "Admin", value: "Meta de produção atualizada" },
                ].map((log, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-2 rounded-full bg-accent" />
                      <div>
                        <p className="font-tech text-sm font-semibold">{log.action}</p>
                        <p className="text-xs text-muted-foreground">{log.value}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-tech text-primary">{log.time}</p>
                      <p className="text-xs text-muted-foreground">{log.user}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}