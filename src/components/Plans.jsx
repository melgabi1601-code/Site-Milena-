import React from 'react'
import { Check } from 'lucide-react'

const plans = [
  { name: 'Online Essencial', price: 'Sob Consulta', features: ['Programa personalizado', 'Videos tutoriais', 'Acompanhamento mensal', 'Suporte WhatsApp'] },
  { name: 'Presencial Premium', price: 'Sob Consulta', highlighted: true, features: ['Treino personalizado', 'Orientação técnica', 'Acompanhamento semanal', 'Ajustes em tempo real', 'Motivação', 'Análise de progresso'] },
  { name: 'Treino em Grupo', price: 'Sob Consulta', features: ['Aulas em grupo', 'Comunidade', 'Variação de treinos', 'Ambiente energético'] }
]

export default function Plans() {
  return (
    <section id="plans" className="py-20 px-4 bg-gradient-to-b from-black to-yellow-500/5 border-b border-yellow-500/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16">Nossos <span className="gradient-gold">Planos</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div key={idx} className={`rounded-2xl p-8 transition-all ${plan.highlighted ? 'bg-gradient-to-b from-yellow-500/30 to-black border-2 border-yellow-500 scale-105' : 'bg-white/5 border border-yellow-500/20'}`}>
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-yellow-500 text-3xl font-bold mb-6">{plan.price}</p>
              <ul className="space-y-3">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex gap-2 text-gray-300">
                    <Check size={20} className="text-yellow-500" />{f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}