import React from 'react'
import { Star } from 'lucide-react'

const results = [
  { before: '📸', after: '💪', name: 'Resultado 1' },
  { before: '📸', after: '✨', name: 'Resultado 2' },
  { before: '📸', after: '🔥', name: 'Resultado 3' }
]

export default function Results() {
  return (
    <section id="results" className="py-20 px-4 bg-gradient-to-b from-black to-yellow-500/5 border-b border-yellow-500/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16">Resultados <span className="gradient-gold">Reais</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {results.map((result) => (
            <div key={result.name}>
              <div className="flex gap-4 h-64 mb-4">
                <div className="flex-1 bg-white/5 border border-yellow-500/20 rounded-lg flex items-center justify-center text-5xl">{result.before}</div>
                <div className="flex items-center text-3xl text-yellow-500">→</div>
                <div className="flex-1 bg-gradient-to-b from-yellow-500/20 to-black border border-yellow-500/50 rounded-lg flex items-center justify-center text-5xl">{result.after}</div>
              </div>
              <h3 className="text-xl font-bold mb-2">{result.name}</h3>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (<Star key={i} size={16} className="fill-yellow-500 text-yellow-500" />))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}