import React from 'react'
import { MapPin, Phone, Instagram } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-black border-t border-yellow-500/20 py-12 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div>
          <h3 className="text-2xl font-bold mb-3"><span className="gradient-gold">Milena</span> Nolasco</h3>
          <p className="text-gray-400 text-sm">Personal Trainer Premium em Salvador</p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Contato</h4>
          <div className="space-y-2 text-gray-400 text-sm">
            <div className="flex gap-2"><Phone size={18} className="text-yellow-500" /> +55 71 98804-2550</div>
            <div className="flex gap-2"><MapPin size={18} className="text-yellow-500" /> Salvador, BA</div>
            <div className="flex gap-2"><Instagram size={18} className="text-yellow-500" /> @milenanolascopersonal</div>
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-4">Links</h4>
          <div className="space-y-2 text-gray-400 text-sm">
            <a href="#about" className="block hover:text-yellow-500">Sobre</a>
            <a href="#services" className="block hover:text-yellow-500">Serviços</a>
            <a href="#plans" className="block hover:text-yellow-500">Planos</a>
          </div>
        </div>
      </div>
      <div className="border-t border-yellow-500/20 pt-8 text-center text-gray-400 text-sm">
        <p>&copy; 2026 Milena Nolasco. Transformando vidas através do fitness.</p>
      </div>
    </footer>
  )
}