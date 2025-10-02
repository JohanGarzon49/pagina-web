import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function Product(){
  const { id } = useParams()
  const [prod, setProd] = useState<any>(null)
  useEffect(()=>{
    fetch('http://localhost:4000/products/'+id)
      .then(r=>r.json())
      .then(setProd)
      .catch(()=>setProd(null))
  },[id])
  if (!prod) return <div>Cargando...</div>
  return (
    <div className="card p-3 center-card">
      <h4>{prod.name}</h4>
      <img src={prod.image} style={{width:'100%', maxHeight:300, objectFit:'cover'}} alt="" />
      <p className="mt-2">Precio: ${prod.price}</p>
      <button className="btn btn-success" onClick={async ()=>{
        const token = localStorage.getItem('token')
        const res = await fetch('http://localhost:4000/cart', {
          method:'POST',
          headers:{ 'Content-Type':'application/json', 'Authorization':'Bearer '+token},
          body: JSON.stringify({ productId: prod.id, qty:1 })
        })
        const j = await res.json()
        alert(j.message || JSON.stringify(j))
      }}>Agregar al carrito</button>
    </div>
  )
}
