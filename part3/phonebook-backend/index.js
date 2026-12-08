import mongoose from 'mongoose'
import app from './app.js'
import config from './utils/config.js'

if (!config.MONGODB_URI) {
  console.error('MONGODB_URI is not set. Copy .env.example to .env and configure it.')
  process.exit(1)
}

try {
  await mongoose.connect(config.MONGODB_URI)
  const server = app.listen(config.PORT, () => {
    console.log(`Phonebook server running on port ${config.PORT}`)
  })
  const shutdown = async () => {
    server.close(async () => {
      await mongoose.connection.close()
      process.exit(0)
    })
  }
  process.on('SIGINT', shutdown)
  process.on('SIGTERM', shutdown)
} catch (error) {
  console.error('Database connection failed:', error.message)
  process.exit(1)
}
