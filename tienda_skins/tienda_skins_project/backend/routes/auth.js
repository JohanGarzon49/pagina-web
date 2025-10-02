const express = require('express')
const router = express.Router()
const users = require('../utils/users')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const JWT_SECRET = process.env.JWT_SECRET || 'tienda_skins_secret'

users.seedDemo()

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body
    const user = users.findByEmail(email)
    if (!user) return res.status(401).json({ message: 'Usuario no existe' })
    const ok = await bcrypt.compare(password, user.passwordHash)
    if (!ok) return res.status(401).json({ message: 'Contraseña inválida' })
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '2h' })
    res.json({ token })
  } catch(err){ next(err) }
})

module.exports = router
