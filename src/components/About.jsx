import React from 'react'

export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-black border-b border-yellow-500/20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-5xl font-bold mb-6">Olá, eu sou <span className="gradient-gold">Milena</span></h2>
          <p className="text-lg text-gray-300 mb-4">Personal Trainer certificada com 10+ anos de experiência. Já transformei 300+ alunos.</p>
          <p className="text-lg text-gray-300 mb-6">Trabalho com treinos online, presencial, em grupos e beach training. Cada programa é 100% personalizado.</p>
          <div className="flex gap-4">
            <a href="https://www.instagram.com/milenanolascopersonal" target="_blank" rel="noopener noreferrer" className="bg-yellow-500 text-black font-bold py-2 px-6 rounded-lg">Instagram</a>
            <a href="https://wa.me/5571988042550" target="_blank" rel="noopener noreferrer" className="border-2 border-yellow-500 text-yellow-500 font-bold py-2 px-6 rounded-lg">Contate</a>
          </div>
        </div>
        <div className="bg-white/5 border border-yellow-500/30 rounded-2xl h-80 flex items-center justify-center text-gray-400">
          📸 Foto de Milena
        </div>
      </div>
    </section>
  )
}