import React from 'react'

export default function Footer() {
  return (
    <div className='justify-center bg-amber-300'>
        <div className='flex justify-center gap-4'>
            <img src="/instagram.png" alt="Logo" className=''/>
            <img src="/facebook.png" alt="Logo" />
            <img src="/whatsapp.png" alt="Logo" />
        </div>
        <div className=''>
            <ul className='flex gap-4'>
                <li><a href="#">Inicio</a></li>
                <li><a href="#">Acerca de</a></li>
                <li><a href="#">Contacto</a></li>
            </ul>
        </div>

    </div>
  )
}
