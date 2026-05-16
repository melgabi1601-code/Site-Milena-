import React from 'react'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-yellow-600/10 via-black to-black"></div>
      <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
        <span className="text-yellow-500 font-semibold text-sm tracking-widest uppercase mb-6 inline-block">🏆 Transformação Garantida</span>
        <h1 className="text-6xl lg:text-7xl font-bold mb-6">
          <span className="block text-white">Seu Corpo</span>
          <span className="block gradient-gold">Sua Transformação</span>
        </h1>
        <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">Personal Trainer em Salvador com +10 anos de experiência. 300+ alunos transformados.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-8 rounded-lg">Ver Planos</button>
          <a href="https://wa.me/5571988042550" target="_blank" rel="noopener noreferrer" className="border-2 border-yellow-500 text-yellow-500 font-bold py-3 px-8 rounded-lg">WhatsApp</a>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown size={32} className="text-yellow-500" />
      </div>
    </section>
  )
}