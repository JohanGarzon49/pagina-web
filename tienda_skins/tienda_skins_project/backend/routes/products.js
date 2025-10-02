const express = require('express')
const router = express.Router()
const db = require('../utils/db')

router.get('/', (req, res) => {
  res.json(db.getProducts())
})

router.get('/:id', (req, res) => {
  const p = db.getProducts().find(x => x.id == req.params.id)
  if (!p) return res.status(404).json({ message: 'No encontrado' })
  res.json(p)
})

module.exports = router
