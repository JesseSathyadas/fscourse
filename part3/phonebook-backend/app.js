import express from 'express'
import cors from 'cors'
import personsRouter from './controllers/persons.js'
import middleware from './utils/middleware.js'

const app = express()
app.use(cors())
app.use(express.json())
app.use(middleware.requestLogger)
app.get('/info', async (_request, response, next) => {
  try {
    const Person = (await import('./models/person.js')).default
    const count = await Person.countDocuments({})
    response.send(`<p>Phonebook has info for ${count} people</p><p>${new Date()}</p>`)
  } catch (error) { next(error) }
})
app.use('/api/persons', personsRouter)
app.use(express.static('dist'))
app.use(middleware.unknownEndpoint)
app.use(middleware.errorHandler)

export default app
