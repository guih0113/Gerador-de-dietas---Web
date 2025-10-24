export interface DietData {
  name: string
  age: number
  height: number
  weight: number
  activityLevel: 'sedentary' | '2x_week' | '4x_week'
  gender: 'masculine' | 'feminine'
  objective: 'lose_weight' | 'maintain_weight' | 'gain_weight'
}
