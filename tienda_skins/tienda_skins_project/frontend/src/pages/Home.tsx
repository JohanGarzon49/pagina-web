import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

type Product = { id:number, name:string, price:number, image:string }

export default function Home(){
  const [products, setProducts] = useState<Product[]>([])
  useEffect(()=>{
    fetch('http://localhost:4000/products')
      .then(r=>r.json())
      .then(setProducts)
      .catch(()=>setProducts([]))
  },[])
  return (
    <div>
      <h3>Catálogo de Skins</h3>
      <div className="row">
        {products.map(p=> (
          <div className="col-md-4 mb-3" key={p.id}>
            <div className="card product-card">
              <img src={p.image} className="card-img-top" alt={p.name} style={{height:140, objectFit:'cover'}}/>
              <div className="card-body">
                <h5 className="card-title">{p.name}</h5>
                <p className="card-text">Precio: ${p.price}</p>
                <Link to={'/product/'+p.id} className="btn btn-primary">Ver</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
