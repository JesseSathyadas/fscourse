import { before, after, beforeEach, test } from 'node:test'
import assert from 'node:assert/strict'
import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'
import supertest from 'supertest'
import app from '../app.js'
import Person from '../models/person.js'

let mongo
const api = supertest(app)

before(async () => {
  mongo = await MongoMemoryServer.create()
  await mongoose.connect(mongo.getUri())
})
beforeEach(async () => {
  await Person.deleteMany({})
  await Person.insertMany([
    { name: 'Ada Lovelace', number: '040-123456' },
    { name: 'Grace Hopper', number: '050-987654' },
  ])
})
after(async () => {
  await mongoose.connection.close()
  await mongo.stop()
})

test('all persons are returned as JSON', async () => {
  const response = await api.get('/api/persons').expect(200).expect('Content-Type', /json/)
  assert.equal(response.body.length, 2)
})
test('a person can be added', async () => {
  const response = await api.post('/api/persons')
    .send({ name: 'Katherine Johnson', number: '123-456789' }).expect(201)
  assert.equal(response.body.name, 'Katherine Johnson')
  assert.ok(response.body.id)
})
test('adding without required fields is rejected', async () => {
  await api.post('/api/persons').send({ name: 'Incomplete' }).expect(400)
})
test('duplicate names are rejected', async () => {
  await api.post('/api/persons')
    .send({ name: 'Ada Lovelace', number: '123456789' }).expect(409)
})
test('a person can be deleted', async () => {
  const person = await Person.findOne({ name: 'Ada Lovelace' })
  await api.delete(`/api/persons/${person.id}`).expect(204)
  assert.equal(await Person.countDocuments({}), 1)
})
test('malformatted ids return 400', async () => {
  await api.get('/api/persons/not-an-id').expect(400)
})
test('unknown endpoints return 404', async () => {
  await api.get('/not-a-route').expect(404)
})


test('a single person can be fetched by id', async () => {
  const person = await Person.findOne({ name: 'Ada Lovelace' })
  const response = await api.get(`/api/persons/${person.id}`).expect(200)
  assert.equal(response.body.name, 'Ada Lovelace')
})

test('an unknown person id returns 404', async () => {
  const missingId = new mongoose.Types.ObjectId()
  await api.get(`/api/persons/${missingId}`).expect(404)
})

test('a person can be updated', async () => {
  const person = await Person.findOne({ name: 'Ada Lovelace' })
  const response = await api.put(`/api/persons/${person.id}`)
    .send({ name: 'Ada Lovelace', number: '040-000000' }).expect(200)
  assert.equal(response.body.number, '040-000000')
})

test('invalid phone numbers are rejected', async () => {
  await api.post('/api/persons')
    .send({ name: 'Invalid Number', number: 'not-a-number' }).expect(400)
})

test('the info endpoint reports the number of entries', async () => {
  const response = await api.get('/info').expect(200).expect('Content-Type', /html/)
  assert.match(response.text, /Phonebook has info for 2 people/)
})

test('names shorter than three characters are rejected', async () => {
  await api.post('/api/persons')
    .send({ name: 'Al', number: '040-123456' }).expect(400)
})

test('phone numbers with fewer than eight digits are rejected', async () => {
  await api.post('/api/persons')
    .send({ name: 'Short Number', number: '040-1234' }).expect(400)
})

test('phone numbers with at least eight digits and the expected format are accepted', async () => {
  await api.post('/api/persons')
    .send({ name: 'Valid Number', number: '040-123456' }).expect(201)
})
