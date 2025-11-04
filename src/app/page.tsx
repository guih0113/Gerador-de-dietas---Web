'use client'

import { MainScreen } from './_components/main-screen'

export default function Home() {
  function handleNavigate(screen: 'diet' | 'training') {
    if (screen === 'diet') {
      window.location.href = '/diet'
    } else if (screen === 'training') {
      window.location.href = '/training'
    }
  }

  return <MainScreen onNavigate={handleNavigate} />
}
