import React from 'react'

export default function Navbar() {
  return (
    <div className="bg-amber-300 h-37.5 rounded-3xl m-2">
      <div className="flex justify-center gap-360 h-37.5">
      <img src="/logo.png" alt="Logo" className="h-40 w-40"/>
      <ul className="flex gap-4 items-end pb-4 underline font-bold">
        <li><a href="/">Inicio</a></li>
        <li><a href="/">Contacto</a></li>
        <li><a href="/">Nosotros</a></li>
        <li><a href="/">Ayuda</a></li>
      </ul>
      </div>
    </div>
  )
}

