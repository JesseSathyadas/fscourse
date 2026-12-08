import express from 'express'
import Person from '../models/person.js'

const personsRouter = express.Router()

personsRouter.get('/', async (_request, response, next) => {
  try {
    const persons = await Person.find({})
    response.json(persons)
  } catch (error) { next(error) }
})

personsRouter.get('/:id', async (request, response, next) => {
  try {
    const person = await Person.findById(request.params.id)
    if (!person) return response.status(404).json({ error: 'person not found' })
    response.json(person)
  } catch (error) { next(error) }
})

personsRouter.post('/', async (request, response, next) => {
  try {
    const { name, number } = request.body
    if (!name || !number) return response.status(400).json({ error: 'name and number are required' })
    const existing = await Person.findOne({ name })
    if (existing) return response.status(409).json({ error: 'name must be unique' })
    const person = new Person({ name, number })
    const savedPerson = await person.save()
    response.status(201).json(savedPerson)
  } catch (error) { next(error) }
})

personsRouter.put('/:id', async (request, response, next) => {
  try {
    const updated = await Person.findByIdAndUpdate(
      request.params.id,
      { name: request.body.name, number: request.body.number },
      { new: true, runValidators: true, context: 'query' },
    )
    if (!updated) return response.status(404).json({ error: 'person not found' })
    response.json(updated)
  } catch (error) { next(error) }
})

personsRouter.delete('/:id', async (request, response, next) => {
  try {
    const deleted = await Person.findByIdAndDelete(request.params.id)
    if (!deleted) return response.status(404).json({ error: 'person not found' })
    response.status(204).end()
  } catch (error) { next(error) }
})

export default personsRouter
