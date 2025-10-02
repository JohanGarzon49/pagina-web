import React, { useEffect, useState } from 'react'

export default function Cart(){
  const [items, setItems] = useState<any[]>([])
  useEffect(()=>{
    const token = localStorage.getItem('token')
    fetch('http://localhost:4000/cart', { headers: { 'Authorization': 'Bearer '+token } })
      .then(r=>r.json())
      .then(setItems)
      .catch(()=>setItems([]))
  },[])
  async function checkout(){
    const token = localStorage.getItem('token')
    const res = await fetch('http://localhost:4000/orders', { method:'POST', headers:{ 'Authorization':'Bearer '+token } })
    const j = await res.json()
    alert(j.message || JSON.stringify(j))
  }
  return (
    <div>
      <h3>Carrito</h3>
      {items.length===0 && <p>No hay items en el carrito.</p>}
      {items.map((it,i)=> (
        <div key={i} className="card mb-2 p-2">
          <strong>{it.name}</strong> - Cantidad: {it.qty} - Precio: ${it.price}
        </div>
      ))}
      {items.length>0 && <button className="btn btn-primary" onClick={checkout}>Comprar</button>}
    </div>
  )
}
