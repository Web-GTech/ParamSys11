import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Header } from "@/components/Header"
import { LineSelector } from "@/components/LineSelector"
import { EquipmentCard } from "@/components/EquipmentCard"
import { ParameterModal } from "@/components/ParameterModal"
import { AuthModal } from "@/components/auth/AuthModal"
import { EmptyStateModal } from "@/components/auth/EmptyStateModal"
import { AdminPanel } from "@/components/admin/AdminPanel"
import { useAuth } from "@/contexts/AuthContext"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

// Dados mockados para demonstração
const mockLines = [
  {
    id: "527",
    name: "LINHA 527",
    description: "Linha de produção principal com 12 equipamentos de alta precisão",
    equipmentCount: 12,
    status: 'active' as const
  },
  {
    id: "528", 
    name: "LINHA 528",
    description: "Linha secundária especializada em produtos especiais",
    equipmentCount: 8,
    status: 'maintenance' as const
  },
  {
    id: "541",
    name: "LINHA 541",
    description: "Nova linha automatizada com tecnologia de ponta",
    equipmentCount: 15,
    status: 'active' as const
  }
]

const mockEquipments = {
  "527": [
    {
      id: "eq-001",
      name: "REATOR PRINCIPAL",
      type: 'temperature' as const,
      status: 'operational' as const,
      lastValue: 85.2,
      unit: "°C",
      targetValue: 85.0,
      lastUpdate: "14:32:15"
    },
    {
      id: "eq-002", 
      name: "COMPRESSOR A1",
      type: 'pressure' as const,
      status: 'warning' as const,
      lastValue: 152.8,
      unit: "PSI",
      targetValue: 150.0,
      lastUpdate: "14:32:10"
    },
    {
      id: "eq-003",
      name: "MOTOR PRINCIPAL",
      type: 'power' as const,
      status: 'operational' as const,
      lastValue: 1245.5,
      unit: "kW",
      targetValue: 1250.0,
      lastUpdate: "14:32:12"
    },
    {
      id: "eq-004",
      name: "SISTEMA CONTROLE",
      type: 'cpu' as const,
      status: 'operational' as const,
      lastValue: 67.3,
      unit: "%",
      targetValue: 70.0,
      lastUpdate: "14:32:18"
    },
    {
      id: "eq-005",
      name: "BOMBA HIDRÁULICA",
      type: 'pressure' as const,
      status: 'error' as const,
      lastValue: 45.2,
      unit: "BAR",
      targetValue: 50.0,
      lastUpdate: "14:31:45"
    },
    {
      id: "eq-006",
      name: "VENTILADOR CENTRAL",
      type: 'general' as const,
      status: 'operational' as const,
      lastValue: 2850.0,
      unit: "RPM",
      targetValue: 2800.0,
      lastUpdate: "14:32:20"
    }
  ]
}

const mockEquipmentDetails = {
  "eq-001": {
    id: "eq-001",
    name: "REATOR PRINCIPAL",
    lastUpdate: "14:32:15",
    parameters: [
      {
        name: "Temperatura",
        currentValue: 85.2,
        targetValue: 85.0,
        unit: "°C",
        trend: 'stable' as const,
        history: []
      },
      {
        name: "Pressão Interna",
        currentValue: 12.5,
        targetValue: 12.0,
        unit: "BAR",
        trend: 'up' as const,
        history: []
      },
      {
        name: "Nível de Líquido",
        currentValue: 87.3,
        targetValue: 85.0,
        unit: "%",
        trend: 'stable' as const,
        history: []
      }
    ]
  }
}

const Index = () => {
  const [selectedLine, setSelectedLine] = useState<string | null>(null)
  const [selectedEquipment, setSelectedEquipment] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleLineSelect = (lineId: string) => {
    setSelectedLine(lineId)
  }

  const handleEquipmentClick = (equipmentId: string) => {
    setSelectedEquipment(equipmentId)
    setIsModalOpen(true)
  }

  const handleBackToLines = () => {
    setSelectedLine(null)
  }

  const handleConfigClick = () => {
    // TODO: Implementar navegação para login admin
    console.log("Navegar para configuração/login")
  }

  const currentEquipments = selectedLine ? mockEquipments[selectedLine as keyof typeof mockEquipments] || [] : []
  const currentEquipmentDetails = selectedEquipment ? mockEquipmentDetails[selectedEquipment as keyof typeof mockEquipmentDetails] : null

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Header onConfigClick={handleConfigClick} />
        
        <main className="relative">
          <AnimatePresence mode="wait">
            {!selectedLine ? (
              <motion.div
                key="line-selector"
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
              >
                <LineSelector lines={mockLines} onLineSelect={handleLineSelect} />
              </motion.div>
            ) : (
              <motion.div
                key="equipment-view"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 100 }}
                transition={{ duration: 0.5 }}
                className="p-6"
              >
                <div className="container mx-auto">
                  {/* Header da linha selecionada */}
                  <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="flex items-center justify-between mb-8"
                  >
                    <div className="flex items-center gap-4">
                      <Button
                        variant="glass"
                        size="icon"
                        onClick={handleBackToLines}
                        className="hover:shadow-arc animate-glow-pulse"
                      >
                        <ArrowLeft className="h-5 w-5" />
                      </Button>
                      <div>
                        <h1 className="font-stark text-4xl font-bold text-primary text-glow">
                          {mockLines.find(l => l.id === selectedLine)?.name}
                        </h1>
                        <p className="text-muted-foreground font-code">
                          {currentEquipments.length} equipamentos monitorados • Sistema Stark
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Grid de equipamentos */}
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {currentEquipments.map((equipment, index) => (
                      <motion.div
                        key={equipment.id}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        <EquipmentCard
                          equipment={equipment}
                          onClick={() => handleEquipmentClick(equipment.id)}
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Modal de parâmetros */}
        <ParameterModal
          equipment={currentEquipmentDetails}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
    </ThemeProvider>
  )
}

export default Index