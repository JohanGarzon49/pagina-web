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

router.post('/', authMiddleware, (req, res) => {
  // For demo, clear cart and return success
  res.json({ message: 'Compra realizada con éxito (simulada)' })
})

module.exports = router
