require('dotenv').config()
const express = require('express')
const http = require('http')
const cors = require('cors')
const morgan = require('morgan')
const connectDB = require('./config/db')
const { initSocket } = require('./config/socket')
const errorHandler = require('./middlewares/errorMiddleware')

const app = express()
const server = http.createServer(app)

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }))
app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: true }))
if (process.env.NODE_ENV === 'development') app.use(morgan('dev'))

app.get('/api/health', (req, res) => res.json({
  status: 'OK',
  message: 'NariRaksha AI API running'
}))

app.use('/api/auth', require('./routes/authRoutes'))
app.use('/api/women-safety', require('./routes/womenSafetyRoutes'))

app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found' }))
app.use(errorHandler)

const PORT = process.env.PORT || 5000

async function startServer() {
  await connectDB()
  initSocket(server)
  server.listen(PORT, () => {
    console.log(`NariRaksha AI API running at http://localhost:${PORT}`)
    console.log('Socket.io ready')
  })
}

startServer()
