import { motion } from "framer-motion"
import { 
  Cpu, 
  Zap, 
  Thermometer, 
  Gauge, 
  Settings, 
  Activity,
  AlertTriangle,
  CheckCircle2
} from "lucide-react"
import { Button } from "./ui/button"

interface Equipment {
  id: string
  name: string
  type: 'cpu' | 'power' | 'temperature' | 'pressure' | 'general'
  status: 'operational' | 'warning' | 'error' | 'maintenance'
  lastValue: number
  unit: string
  targetValue?: number
  lastUpdate: string
}

interface EquipmentCardProps {
  equipment: Equipment
  onClick: () => void
}

const equipmentIcons = {
  cpu: Cpu,
  power: Zap,
  temperature: Thermometer,
  pressure: Gauge,
  general: Activity
}

const statusColors = {
  operational: 'text-accent border-accent/30',
  warning: 'text-warning border-warning/30',
  error: 'text-destructive border-destructive/30',
  maintenance: 'text-muted-foreground border-muted/30'
}

const statusLabels = {
  operational: 'OPERACIONAL',
  warning: 'ATENÇÃO',
  error: 'ERRO',
  maintenance: 'MANUTENÇÃO'
}

const statusIcons = {
  operational: CheckCircle2,
  warning: AlertTriangle,
  error: AlertTriangle,
  maintenance: Settings
}

export function EquipmentCard({ equipment, onClick }: EquipmentCardProps) {
  const Icon = equipmentIcons[equipment.type]
  const StatusIcon = statusIcons[equipment.status]

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group cursor-pointer"
      onClick={onClick}
    >
      <div className="relative overflow-hidden rounded-xl border border-border bg-gradient-surface shadow-tech hover:shadow-arc transition-all duration-500 glass">
        <div className="absolute inset-0 bg-gradient-hologram opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="scan-line" />
        
        <div className="relative p-6">
          {/* Header com ícone e status */}
          <div className="flex items-start justify-between mb-4">
            <div className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-arc border-2 ${statusColors[equipment.status]} animate-glow-pulse`}>
              <Icon className="h-7 w-7 text-primary-foreground" />
            </div>
            <div className="flex items-center gap-2">
              <StatusIcon className={`h-4 w-4 ${statusColors[equipment.status].split(' ')[0]}`} />
              <span className={`text-xs font-code font-bold ${statusColors[equipment.status].split(' ')[0]} px-2 py-1 rounded-md bg-background/20 backdrop-blur-sm`}>
                {statusLabels[equipment.status]}
              </span>
            </div>
          </div>

          {/* Nome do equipamento */}
          <h3 className="font-stark text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
            {equipment.name}
          </h3>

          {/* Valor atual */}
          <div className="mb-6">
            <div className="flex items-baseline gap-2">
              <span className="font-code text-3xl font-bold text-primary">
                {equipment.lastValue.toFixed(1)}
              </span>
              <span className="text-sm text-muted-foreground font-code">
                {equipment.unit}
              </span>
            </div>
            {equipment.targetValue && (
              <div className="text-xs text-muted-foreground font-code mt-1">
                Target: <span className="text-accent">{equipment.targetValue.toFixed(1)} {equipment.unit}</span>
              </div>
            )}
          </div>

          {/* Última atualização */}
          <div className="flex items-center justify-between text-xs text-muted-foreground font-code">
            <span>Updated: {equipment.lastUpdate}</span>
            <motion.div
              animate={{ rotate: equipment.status === 'operational' ? 360 : 0 }}
              transition={{ duration: 2, repeat: equipment.status === 'operational' ? Infinity : 0 }}
            >
              <Activity className="h-4 w-4 text-primary" />
            </motion.div>
          </div>

          {/* Indicador Arc Reactor */}
          <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-arc group-hover:w-full transition-all duration-500" />
        </div>
      </div>
    </motion.div>
  )
}