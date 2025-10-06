'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Utensils } from 'lucide-react'
import { useForm } from 'react-hook-form'
import z from 'zod'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'

const dietSchema = z.object({
  name: z.string().min(3, 'O nome deve ter no mínimo 3 caracteres'),
  age: z.number().int().positive(),
  height: z.number().positive(),
  weight: z.number().positive(),
  activityLevel: z.enum(['sedentary', '2x_week', '4x_week'], {
    error: 'Selecione o nível de atividade'
  }),
  gender: z.enum(['masculine', 'feminine'], { error: 'Selecione o gênero' }),
  objective: z.enum(['lose_weight', 'maintain_weight', 'gain_weight'], {
    error: 'Selecione o objetivo'
  })
})

type DietSchemaFormData = z.infer<typeof dietSchema>

interface DietFormProps {
  onSubmit: (data: DietSchemaFormData) => void
}

export function DietForm({ onSubmit }: DietFormProps) {
  const form = useForm<DietSchemaFormData>({
    resolver: zodResolver(dietSchema),
    defaultValues: {
      name: '',
      age: undefined,
      height: undefined,
      weight: undefined,
      activityLevel: undefined,
      gender: undefined,
      objective: undefined
    }
  })

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 p-4">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="-top-40 -right-40 absolute h-80 w-80 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="-bottom-40 -left-40 absolute h-80 w-80 rounded-full bg-green-200/30 blur-3xl" />
        <div className="-translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2 h-96 w-96 rounded-full bg-teal-200/20 blur-3xl" />
      </div>

      <div className="relative flex min-h-screen items-center justify-center py-12">
        <Card className="w-full max-w-2xl border-emerald-200/50 bg-white/80 shadow-2xl backdrop-blur-sm transition-all duration-300 hover:shadow-emerald-200/50">
          <div className="p-8 md:p-10">
            <div className="mb-10 text-center">
              <div className="relative mx-auto mb-6 inline-flex">
                <div className="absolute inset-0 animate-pulse rounded-full bg-emerald-400/20 blur-xl" />
                <div className="relative rounded-full bg-gradient-to-br from-emerald-400 to-green-500 p-4 shadow-lg">
                  <Utensils className="h-10 w-10 text-white" strokeWidth={2.5} />
                </div>
              </div>
              <h1 className="mb-3 bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text font-bold text-4xl text-transparent">
                Calcule sua dieta
              </h1>
              <p className="text-gray-600 text-sm">
                Preencha seus dados para receber um plano personalizado
              </p>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-7">
                <div className="space-y-5">
                  <div className="flex items-center gap-2 border-emerald-100 border-b pb-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <h3 className="font-semibold text-emerald-900 text-lg">Dados pessoais</h3>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-medium text-gray-700 text-sm">
                            Nome completo
                          </FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="Digite seu nome..."
                              className="border-gray-200 transition-all focus:border-emerald-400 focus:ring-emerald-400/20"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="age"
                      render={() => (
                        <FormItem>
                          <FormLabel className="font-medium text-gray-700 text-sm">Idade</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              {...form.register('age', {
                                setValueAs: (value) => (value === '' ? undefined : Number(value))
                              })}
                              step="any"
                              placeholder="Ex: 28"
                              className="border-gray-200 transition-all focus:border-emerald-400 focus:ring-emerald-400/20"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    <FormField
                      control={form.control}
                      name="weight"
                      render={() => (
                        <FormItem>
                          <FormLabel className="font-medium text-gray-700 text-sm">
                            Peso (kg)
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              {...form.register('weight', {
                                setValueAs: (value) =>
                                  value === '' ? undefined : parseFloat(value)
                              })}
                              step="any"
                              placeholder="Ex: 75"
                              className="border-gray-200 transition-all focus:border-emerald-400 focus:ring-emerald-400/20"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="height"
                      render={() => (
                        <FormItem>
                          <FormLabel className="font-medium text-gray-700 text-sm">
                            Altura (cm)
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              {...form.register('height', {
                                setValueAs: (value) =>
                                  value === '' ? undefined : parseFloat(value)
                              })}
                              step="any"
                              placeholder="Ex: 175"
                              className="border-gray-200 transition-all focus:border-emerald-400 focus:ring-emerald-400/20"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="gender"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-medium text-gray-700 text-sm">Sexo</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="w-full border-gray-200 transition-all focus:border-emerald-400 focus:ring-emerald-400/20">
                                <SelectValue placeholder="Selecione" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="masculine">Masculino</SelectItem>
                              <SelectItem value="feminine">Feminino</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="activityLevel"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-medium text-gray-700 text-sm">
                            Nível de atividade
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="w-full border-gray-200 transition-all focus:border-emerald-400 focus:ring-emerald-400/20">
                                <SelectValue placeholder="Selecione" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="sedentary">Sedentário</SelectItem>
                              <SelectItem value="2x_week">2x por semana</SelectItem>
                              <SelectItem value="4x_week">4x por semana</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="objective"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-medium text-gray-700 text-sm">
                            Objetivo
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="w-full border-gray-200 transition-all focus:border-emerald-400 focus:ring-emerald-400/20">
                                <SelectValue placeholder="Selecione" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="lose_weight">Perder peso</SelectItem>
                              <SelectItem value="maintain_weight">Manter peso</SelectItem>
                              <SelectItem value="gain_weight">Ganhar peso</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <Button className="mt-8 w-full bg-gradient-to-r from-emerald-500 to-green-600 py-6 font-semibold text-base text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:from-emerald-600 hover:to-green-700 hover:shadow-emerald-500/30">
                  Gerar minha dieta
                </Button>
              </form>
            </Form>
          </div>
        </Card>
      </div>
    </div>
  )
}
