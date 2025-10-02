import React from 'react'
import { Link } from 'react-router-dom'

export default function Header(){
  return (
    <header className="bg-dark text-white p-3">
      <div className="container d-flex align-items-center justify-content-between">
        <h4 className="mb-0">Tienda de Skins</h4>
        <nav>
          <Link to="/" className="text-white me-3">Inicio</Link>
          <Link to="/cart" className="text-white me-3">Carrito</Link>
          <Link to="/login" className="text-white">Login</Link>
        </nav>
      </div>
    </header>
  )
}
