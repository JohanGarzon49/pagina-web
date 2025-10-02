import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const nav = useNavigate()

  async function submit(e: React.FormEvent){
    e.preventDefault()
    setError('')
    try {
      const res = await fetch('http://localhost:4000/auth/login', {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Error al iniciar sesión')
      localStorage.setItem('token', data.token)
      nav('/')
    } catch(err:any){
      setError(err.message)
    }
  }

  return (
    <div className="card p-4 center-card">
      <h5 className="card-title">Iniciar sesión</h5>
      <form onSubmit={submit}>
        <div className="mb-3">
          <label className="form-label">Correo</label>
          <input className="form-control" value={email} onChange={e=>setEmail(e.target.value)} type="email" required/>
        </div>
        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input className="form-control" value={password} onChange={e=>setPassword(e.target.value)} type="password" required/>
        </div>
        {error && <div className="alert alert-danger">{error}</div>}
        <button className="btn btn-primary w-100" type="submit">Entrar</button>
      </form>
    </div>
  )
}
