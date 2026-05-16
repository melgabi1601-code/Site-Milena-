import React from 'react'

export default function CTA() {
  return (
    <section className="py-20 px-4 bg-gradient-to-r from-yellow-500/20 via-black to-yellow-500/20 border-t border-yellow-500/20 border-b border-yellow-500/20">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl font-bold mb-6">Pronto para sua <span className="gradient-gold">Transformação</span>?</h2>
        <p className="text-xl text-gray-300 mb-8">Vamos começar sua jornada hoje mesmo.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="https://wa.me/5571988042550" target="_blank" rel="noopener noreferrer" className="bg-yellow-500 text-black font-bold py-4 px-8 rounded-lg text-lg">Começar Agora</a>
          <a href="https://www.instagram.com/milenanolascopersonal" target="_blank" rel="noopener noreferrer" className="border-2 border-yellow-500 text-yellow-500 font-bold py-4 px-8 rounded-lg">Instagram</a>
        </div>
      </div>
    </section>
  )
}