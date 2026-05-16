import React from 'react'

const keywords = ['Hipertrofia', 'Emagrecimento', 'Funcional', 'Beach Training', 'Online', 'Presencial', 'Grupos', 'Personal', 'Transformação', 'Resultados']

export default function Marquee() {
  return (
    <div className="bg-gradient-to-r from-black via-yellow-500/5 to-black overflow-hidden">
      <div className="marquee">
        {[...keywords, ...keywords].map((keyword, index) => (
          <div key={index} className="marquee-item">{keyword}</div>
        ))}
      </div>
    </div>
  )
}