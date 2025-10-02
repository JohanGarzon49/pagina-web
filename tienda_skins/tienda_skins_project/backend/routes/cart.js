const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')
const JWT_SECRET = process.env.JWT_SECRET || 'tienda_skins_secret'
const db = require('../utils/db')

function authMiddleware(req, res, next){
  const header = req.headers.authorization
  if (!header) return res.status(401).json({ message: 'No token' })
  const token = header.split(' ')[1]
  try {
    const payload = jwt.verify(token, JWT_SECRET)
    req.user = payload
    next()
  } catch(err){
    return res.status(401).json({ message: 'Token inválido' })
  }
}

// In-memory cart per user (demo)
const carts = {}

router.get('/', authMiddleware, (req, res) => {
  const c = carts[req.user.email] || []
  res.json(c)
})

router.post('/', authMiddleware, (req, res) => {
  const { productId, qty } = req.body
  const p = db.getProducts().find(x=>x.id==productId)
  if (!p) return res.status(400).json({ message: 'Producto no existe' })
  const userCart = carts[req.user.email] || []
  userCart.push({ productId: p.id, name: p.name, price: p.price, qty: qty||1 })
  carts[req.user.email] = userCart
  res.json({ message: 'Producto agregado al carrito' })
})

module.exports = router
