import { motion } from "framer-motion"
import { Button } from "./ui/button"
import { Factory, ChevronRight } from "lucide-react"

interface Line {
  id: string
  name: string
  description: string
  equipmentCount: number
  status: 'active' | 'maintenance' | 'stopped'
}

interface LineSelectorProps {
  lines: Line[]
  onLineSelect: (lineId: string) => void
}

const statusColors = {
  active: 'text-accent',
  maintenance: 'text-warning',
  stopped: 'text-destructive'
}

const statusLabels = {
  active: 'ATIVA',
  maintenance: 'MANUTENÇÃO',
  stopped: 'PARADA'
}

export function LineSelector({ lines, onLineSelect }: LineSelectorProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl"
      >
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-arc shadow-arc animate-arc-pulse">
              <Factory className="h-10 w-10 text-primary-foreground" />
            </div>
          </div>
          <h1 className="font-stark text-5xl font-bold text-primary mb-3 text-glow">
            SELEÇÃO DE LINHA
          </h1>
          <p className="text-muted-foreground font-sans text-lg tracking-wide">
            Escolha a linha de produção para monitoramento
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {lines.map((line, index) => (
            <motion.div
              key={line.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="group relative overflow-hidden rounded-xl border border-border bg-gradient-surface shadow-tech hover:shadow-arc transition-all duration-500 glass">
                <div className="absolute inset-0 bg-gradient-hologram opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="scan-line" />
                
                <div className="relative p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-arc border border-primary/30 animate-glow-pulse">
                      <Factory className="h-7 w-7 text-primary-foreground" />
                    </div>
                    <div className={`text-sm font-code font-bold ${statusColors[line.status]} px-3 py-1 rounded-full bg-background/20 backdrop-blur-sm border border-current/20`}>
                      {statusLabels[line.status]}
                    </div>
                  </div>

                  <h3 className="font-stark text-2xl font-bold text-primary mb-3 group-hover:text-glow transition-all duration-300">
                    {line.name}
                  </h3>
                  
                  <p className="text-muted-foreground font-sans mb-6 line-clamp-2 leading-relaxed">
                    {line.description}
                  </p>

                  <div className="flex items-center justify-between text-sm text-muted-foreground font-code mb-8">
                    <span>Equipamentos: <span className="text-primary font-semibold">{line.equipmentCount}</span></span>
                  </div>

                  <Button
                    variant="stark"
                    className="w-full group-hover:shadow-arc animate-float-subtle"
                    onClick={() => onLineSelect(line.id)}
                  >
                    <span>Acessar Linha</span>
                    <ChevronRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground font-code text-sm opacity-60">
            Sistema Stark Industries • Control Matrix v3.0 • 2024
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}