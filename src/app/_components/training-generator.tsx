
'use client'

import { TrainingData } from '@/types/training-data'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface TrainingGeneratorProps {
  data: TrainingData
  onBack: () => void
}

export function TrainingGenerator({ data, onBack }: TrainingGeneratorProps) {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <Button onClick={onBack} variant="outline" className="mb-4">Voltar</Button>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">Seu Plano de Treino</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold">Objetivo:</h3>
            <p>{data.trainingGoal}</p>
          </div>
          <div>
            <h3 className="font-semibold">Nível de Experiência:</h3>
            <p>{data.experienceLevel}</p>
          </div>
          <div>
            <h3 className="font-semibold">Frequência de Treino:</h3>
            <p>{data.trainingFrequency} dias por semana</p>
          </div>
          <div>
            <h3 className="font-semibold">Equipamento:</h3>
            <p>{data.availableEquipment}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
