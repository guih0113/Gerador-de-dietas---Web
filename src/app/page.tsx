'use client'

import { MainScreen } from './_components/main-screen'

export default function Home() {
  function handleNavigate(screen: 'diet' | 'workout') {
    if (screen === 'diet') {
      window.location.href = '/diet'
    } else if (screen === 'workout') {
      // TODO: Implementar rota para treinos
      alert('Funcionalidade de treinos será implementada em breve!')
    }
  }

  return <MainScreen onNavigate={handleNavigate} />
}
