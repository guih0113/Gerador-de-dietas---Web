'use client'

import { useState } from 'react'
import { DietData } from '@/types/diet-data'
import { DietForm } from '../_components/diet-form'
import { DietGenerator } from '../_components/diet-generator'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

export default function DietPage() {
  const [data, setData] = useState<DietData | null>(null)

  function handleSubmit(userInfo: DietData) {
    setData(userInfo)
  }

  function handleBack() {
    setData(null)
  }

  function handleGoHome() {
    window.location.href = '/'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header with back button */}
      <div className="p-4">
        <Button 
          variant="outline" 
          onClick={handleGoHome}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar ao início
        </Button>
      </div>

      {/* Main content */}
      <div className="container mx-auto px-4">
        {!data ? (
          <DietForm onSubmit={handleSubmit} />
        ) : (
          <DietGenerator data={data} onBack={handleBack} />
        )}
      </div>
    </div>
  )
}
