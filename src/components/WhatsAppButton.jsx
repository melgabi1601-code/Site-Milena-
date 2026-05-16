import React from 'react'
import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
  return (
    <a href="https://wa.me/5571988042550" target="_blank" rel="noopener noreferrer" className="fixed bottom-8 right-8 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg z-50 pulse-animate">
      <MessageCircle size={32} />
    </a>
  )
}