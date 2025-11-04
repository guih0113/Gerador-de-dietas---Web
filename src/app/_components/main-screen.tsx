'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Apple, Dumbbell } from 'lucide-react'

interface MainScreenProps {
  onNavigate: (screen: 'diet' | 'training') => void
}

export function MainScreen({ onNavigate }: MainScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Seu Assistente de Saúde</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Escolha o que você gostaria de gerar hoje: uma dieta personalizada ou um plano de
            treinos
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-0 shadow-lg">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors">
                <Apple className="w-8 h-8 text-green-600" />
              </div>
              <CardTitle className="text-2xl text-slate-900">Gerar Dieta</CardTitle>
              <CardDescription className="text-slate-600 text-base">
                Crie uma dieta personalizada baseada nas suas necessidades nutricionais e objetivos
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <Button
                onClick={() => onNavigate('diet')}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 text-lg"
              >
                Começar Dieta
              </Button>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-0 shadow-lg">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                <Dumbbell className="w-8 h-8 text-blue-600" />
              </div>
              <CardTitle className="text-2xl text-slate-900">Gerar Treino</CardTitle>
              <CardDescription className="text-slate-600 text-base">
                Desenvolva um plano de treinos sob medida, seja para ganho de massa, perda de peso ou manutenção, adaptado ao seu nível de experiência e equipamento disponível.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <Button
                onClick={() => onNavigate('training')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 text-lg"
              >
                Começar Treino
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-12">
          <p className="text-slate-500 text-sm">
            Ambos os geradores utilizam inteligência artificial para criar planos personalizados
          </p>
        </div>
      </div>
    </div>
  )
}
