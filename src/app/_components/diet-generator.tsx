'use client'

import { Loader, Sparkles, ArrowLeft } from 'lucide-react'
import { useRef, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { DietData } from '@/types/diet-data'

export function DietGenerator({ data, onBack }: { data: DietData; onBack?: () => void }) {
  const [output, setOutput] = useState('')
  const [isStreaming, setIsStreaming] = useState(false)

  const controllerRef = useRef<AbortController | null>(null)

  async function startStreaming() {
    const controller = new AbortController()
    controllerRef.current = controller

    setOutput('')
    setIsStreaming(true)

    try {
      const response = await fetch('http://localhost:3333/plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: data.name,
          age: data.age,
          height: data.height,
          weight: data.weight,
          activityLevel: data.activityLevel,
          gender: data.gender,
          objective: data.objective
        }),
        signal: controller.signal
      })

      const reader = response.body?.getReader()
      if (!reader) {
        throw new Error('Failed to get response reader')
      }

      const decoder = new TextDecoder('utf-8')

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        setOutput((prev) => prev + decoder.decode(value))
      }
    } catch (error: unknown) {
      if (error instanceof Error && error.name === 'AbortError') {
        console.log('Request was aborted')
        return
      }

      console.log(error)
    } finally {
      setIsStreaming(false)
      controllerRef.current = null
    }
  }

  async function handleGenerate() {
    if (isStreaming) {
      controllerRef.current?.abort()
      setIsStreaming(false)
      return
    }

    await startStreaming()
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 p-4">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="-top-40 -right-40 absolute h-80 w-80 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="-bottom-40 -left-40 absolute h-80 w-80 rounded-full bg-green-200/30 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl py-12">
        <Card className="mb-8 border-emerald-200/50 bg-white/80 shadow-xl backdrop-blur-sm">
          <div className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-gradient-to-br from-emerald-400 to-green-500 p-3 shadow-lg">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                </div>
                <div>
                  <h2 className="font-bold text-emerald-900 text-xl">{data.name}</h2>
                  <p className="text-gray-600 text-sm">
                    {data.age} anos • {data.height}cm • {data.weight}kg
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {onBack && (
                  <Button
                    variant="outline"
                    onClick={onBack}
                    className="border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Voltar
                  </Button>
                )}
              <Button
                onClick={handleGenerate}
                disabled={isStreaming}
                className="group relative overflow-hidden bg-gradient-to-r from-emerald-500 to-green-600 px-8 py-6 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-emerald-600 hover:to-green-700 hover:shadow-emerald-500/30 disabled:opacity-70"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {isStreaming ? (
                    <Loader className="h-5 w-5 animate-spin" />
                  ) : (
                    <Sparkles className="h-5 w-5" />
                  )}
                  {isStreaming ? 'Parar dieta' : 'Gerar dieta'}
                </span>
                {!isStreaming && (
                  <div className="-translate-x-full absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                )}
              </Button>
            </div>
          </div>
        </Card>

        {output && (
          <Card className="border-emerald-200/50 bg-white/80 shadow-xl backdrop-blur-sm">
            <div className="p-8">
              <div className="mb-6 flex items-center gap-3 border-emerald-100 border-b pb-4">
                <div className="rounded-lg bg-gradient-to-br from-emerald-400 to-green-500 p-2 shadow-md">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <h3 className="bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text font-bold text-2xl text-transparent">
                  Seu Plano Alimentar
                </h3>
              </div>

              <div className="prose prose-emerald max-w-none">
                <ReactMarkdown
                  components={{
                    h2: ({ node, ...props }) => (
                      <h2
                        className="mt-8 mb-4 flex items-center gap-2 border-emerald-200 border-b-2 pb-2 font-bold text-2xl text-emerald-900"
                        {...props}
                      />
                    ),
                    h1: ({ node, ...props }) => (
                      <h1
                        className="mb-6 bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text font-bold text-3xl text-transparent"
                        {...props}
                      />
                    ),
                    p: ({ node, ...props }) => (
                      <p className="mb-4 text-gray-700 leading-relaxed" {...props} />
                    ),
                    ul: ({ node, ...props }) => (
                      <ul
                        className="mb-4 ml-6 list-disc space-y-2 marker:text-emerald-500"
                        {...props}
                      />
                    ),
                    li: ({ node, ...props }) => <li className="pl-2 text-gray-700" {...props} />,
                    strong: ({ node, ...props }) => (
                      <strong className="font-semibold text-emerald-700" {...props} />
                    ),
                    blockquote: ({ node, ...props }) => (
                      <blockquote
                        className="my-4 border-emerald-400 border-l-4 bg-emerald-50 py-2 pr-4 pl-4 text-emerald-800 italic"
                        {...props}
                      />
                    )
                  }}
                >
                  {output}
                </ReactMarkdown>
              </div>

              {isStreaming && (
                <div className="mt-6 flex items-center justify-center gap-2 text-emerald-600 text-sm">
                  <Loader className="h-4 w-4 animate-spin" />
                  <span>Gerando sua dieta personalizada...</span>
                </div>
              )}
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
