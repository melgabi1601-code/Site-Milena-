import React from 'react'
import { Dumbbell, Users, Heart, Zap, Globe, Sun } from 'lucide-react'

const services = [
  { icon: Globe, title: 'Consultoria Online', description: 'Treinos personalizados com acompanhamento remoto.' },
  { icon: Dumbbell, title: 'Presencial', description: 'Atendimento direto em Salvador com orientação técnica.' },
  { icon: Zap, title: 'Funcional', description: 'Movimentos naturais para força e mobilidade.' },
  { icon: Users, title: 'Grupo', description: 'Aulas coletivas motivantes com resultados.' },
  { icon: Heart, title: 'Hipertrofia', description: 'Ganho de massa muscular científico.' },
  { icon: Sun, title: 'Beach Training', description: 'Treinos na praia para o corpo praia.' }
]

export default function Services() {
  return (
    <section id="services" className="py-20 px-4 bg-black border-b border-yellow-500/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16">Meus <span className="gradient-gold">Serviços</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <div key={idx} className="bg-white/5 border border-yellow-500/20 rounded-xl p-6 hover:border-yellow-500/50 transition-all">
                <Icon size={48} className="text-yellow-500 mb-4" />
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-400">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}