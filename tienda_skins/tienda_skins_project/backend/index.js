const express = require('express')
const cors = require('cors')
const authRoutes = require('./routes/auth')
const productsRoutes = require('./routes/products')
const cartRoutes = require('./routes/cart')
const ordersRoutes = require('./routes/orders')
const errorHandler = require('./middleware/errorHandler')

const app = express()
app.use(cors())
app.use(express.json())

app.use('/auth', authRoutes)
app.use('/products', productsRoutes)
app.use('/cart', cartRoutes)
app.use('/orders', ordersRoutes)

app.use(errorHandler)

const PORT = process.env.PORT || 4000
app.listen(PORT, ()=> console.log('Backend running on', PORT))
