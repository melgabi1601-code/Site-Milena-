import React from 'react'
import { Star } from 'lucide-react'

const testimonials = [
  { name: 'João Silva', role: 'Hipertrofia', text: 'Ganho 12kg em 8 meses. Muito profissional!' },
  { name: 'Maria Santos', role: 'Emagrecimento', text: 'Perdi 15kg e ganhei confiança. Recomendo!' },
  { name: 'Carlos Oliveira', role: 'Funcional', text: 'Meu desempenho melhorou muito.' }
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-4 bg-black border-b border-yellow-500/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16">O que Meus <span className="gradient-gold">Alunos</span> Dizem</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white/5 border border-yellow-500/20 rounded-xl p-6">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (<Star key={i} size={18} className="fill-yellow-500" />))}
              </div>
              <p className="text-gray-300 mb-4 italic\"{t.text}\"</p>
              <p className="font-bold">{t.name}</p>
              <p className="text-sm text-yellow-500">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}