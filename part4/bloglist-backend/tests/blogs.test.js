import { before, after, beforeEach, test } from 'node:test'
import assert from 'node:assert/strict'
import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'
import supertest from 'supertest'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import app from '../app.js'
import User from '../models/user.js'
import Blog from '../models/blog.js'

let mongo
let token
let user
let otherUser
const api = supertest(app)

before(async () => {
  process.env.SECRET = 'part-four-test-secret'
  mongo = await MongoMemoryServer.create()
  await mongoose.connect(mongo.getUri())
})

beforeEach(async () => {
  await Blog.deleteMany({})
  await User.deleteMany({})

  const passwordHash = await bcrypt.hash('password123', 10)
  user = await new User({
    username: 'tester',
    name: 'Test User',
    passwordHash,
  }).save()
  otherUser = await new User({
    username: 'otheruser',
    name: 'Other User',
    passwordHash,
  }).save()
  token = jwt.sign({ username: user.username, id: user._id }, process.env.SECRET)
})

after(async () => {
  await mongoose.connection.dropDatabase()
  await mongoose.connection.close()
  await mongo.stop()
})

test('4.1-4.2: application exposes the blog API and unknown routes return 404', async () => {
  await api.get('/api/blogs').expect(200).expect('Content-Type', /json/)
  await api.get('/unknown-route').expect(404)
})

test('4.8: GET /api/blogs returns all blogs as JSON', async () => {
  await new Blog({ title: 'One', url: 'https://one.example', user: user._id }).save()
  await new Blog({ title: 'Two', url: 'https://two.example', user: otherUser._id }).save()
  const response = await api.get('/api/blogs').expect(200).expect('Content-Type', /json/)
  assert.equal(response.body.length, 2)
})

test('4.9: blog JSON uses id and does not expose _id or __v', async () => {
  const blog = await new Blog({ title: 'Identifier', url: 'https://id.example', user: user._id }).save()
  const response = await api.get('/api/blogs').expect(200)
  assert.equal(response.body[0].id, blog._id.toString())
  assert.equal('_id' in response.body[0], false)
  assert.equal('__v' in response.body[0], false)
})

test('4.10: POST /api/blogs creates a blog for the authenticated user', async () => {
  const beforeCount = await Blog.countDocuments({})
  const response = await api.post('/api/blogs')
    .set('Authorization', `Bearer ${token}`)
    .send({ title: 'Created', author: 'Jesse', url: 'https://created.example', likes: 7 })
    .expect(201)
  assert.equal(await Blog.countDocuments({}), beforeCount + 1)
  assert.equal(response.body.title, 'Created')
  assert.equal(response.body.likes, 7)
  assert.equal(response.body.user.id, user._id.toString())
})

test('4.11: likes defaults to zero when omitted', async () => {
  const response = await api.post('/api/blogs')
    .set('Authorization', `Bearer ${token}`)
    .send({ title: 'Default likes', url: 'https://likes.example' })
    .expect(201)
  assert.equal(response.body.likes, 0)
})

test('4.12: missing title or URL returns 400', async () => {
  await api.post('/api/blogs').set('Authorization', `Bearer ${token}`)
    .send({ url: 'https://missing-title.example' }).expect(400)
  await api.post('/api/blogs').set('Authorization', `Bearer ${token}`)
    .send({ title: 'Missing URL' }).expect(400)
})

test('4.13-4.14: deleting a blog removes it and malformed IDs return 400', async () => {
  const blog = await new Blog({ title: 'Delete me', url: 'https://delete.example', user: user._id }).save()
  await api.delete(`/api/blogs/${blog.id}`).set('Authorization', `Bearer ${token}`).expect(204)
  assert.equal(await Blog.countDocuments({}), 0)
  await api.delete('/api/blogs/not-an-id').set('Authorization', `Bearer ${token}`).expect(400)
  await api.put('/api/blogs/not-an-id').send({ likes: 1 }).expect(400)
})

test('4.15: users can be created and listed without exposing password hashes', async () => {
  const created = await api.post('/api/users')
    .send({ username: 'newuser', name: 'New User', password: 'secret123' })
    .expect(201)
  assert.equal(created.body.username, 'newuser')
  assert.equal('passwordHash' in created.body, false)
  const listed = await api.get('/api/users').expect(200)
  assert.equal(listed.body.length, 3)
  assert.equal(listed.body.some(item => 'passwordHash' in item), false)
})

test('4.16: username and password are required and at least three characters', async () => {
  await api.post('/api/users').send({ name: 'No username', password: 'secret' }).expect(400)
  await api.post('/api/users').send({ username: 'short', name: 'Short password', password: 'ab' }).expect(400)
  await api.post('/api/users').send({ username: 'ab', name: 'Short username', password: 'secret' }).expect(400)
})

test('4.16: duplicate usernames are rejected', async () => {
  await api.post('/api/users')
    .send({ username: 'tester', name: 'Duplicate', password: 'secret123' })
    .expect(400)
})

test('4.17: blog lists include creator details and user lists include their blogs', async () => {
  await new Blog({ title: 'Owned by tester', url: 'https://owned.example', user: user._id }).save()
  const blogs = await api.get('/api/blogs').expect(200)
  assert.equal(blogs.body[0].user.username, 'tester')
  const users = await api.get('/api/users').expect(200)
  const listedUser = users.body.find(item => item.id === user._id.toString())
  assert.equal(listedUser.blogs.length, 1)
  assert.equal(listedUser.blogs[0].title, 'Owned by tester')
})

test('4.18: login returns a JWT for valid credentials', async () => {
  const response = await api.post('/api/login')
    .send({ username: 'tester', password: 'password123' })
    .expect(200)
  const decoded = jwt.verify(response.body.token, process.env.SECRET)
  assert.equal(decoded.id, user._id.toString())
  assert.equal(response.body.username, 'tester')
})

test('4.18: invalid credentials return 401', async () => {
  await api.post('/api/login').send({ username: 'tester', password: 'wrong-password' }).expect(401)
  await api.post('/api/login').send({ username: 'missing', password: 'password123' }).expect(401)
})

test('4.19: creating a blog without a valid token is rejected', async () => {
  await api.post('/api/blogs').send({ title: 'No token', url: 'https://no-token.example' }).expect(401)
  await api.post('/api/blogs').set('Authorization', 'Bearer invalid-token')
    .send({ title: 'Bad token', url: 'https://bad-token.example' }).expect(401)
})

test('4.20: token extractor accepts the Bearer authorization header', async () => {
  await api.post('/api/blogs').set('Authorization', `Bearer ${token}`)
    .send({ title: 'Bearer works', url: 'https://bearer.example' }).expect(201)
})

test('4.21: only the blog creator can delete a blog', async () => {
  const blog = await new Blog({ title: 'Protected', url: 'https://protected.example', user: user._id }).save()
  const otherToken = jwt.sign({ username: otherUser.username, id: otherUser._id }, process.env.SECRET)
  await api.delete(`/api/blogs/${blog.id}`).set('Authorization', `Bearer ${otherToken}`).expect(403)
  assert.ok(await Blog.findById(blog.id))
  await api.delete(`/api/blogs/${blog.id}`).set('Authorization', `Bearer ${token}`).expect(204)
  assert.equal(await Blog.findById(blog.id), null)
})

test('4.22: userExtractor attaches the authenticated user to create and delete operations', async () => {
  const created = await api.post('/api/blogs').set('Authorization', `Bearer ${token}`)
    .send({ title: 'User extraction', url: 'https://extractor.example' }).expect(201)
  assert.equal(created.body.user.id, user._id.toString())
  await api.delete(`/api/blogs/${created.body.id}`).set('Authorization', `Bearer ${token}`).expect(204)
  // Public listing remains accessible without an Authorization header.
  await api.get('/api/blogs').expect(200)
})

test('4.23: blog creation returns 401 when no token is supplied', async () => {
  await api.post('/api/blogs')
    .send({ title: 'Unauthorized', url: 'https://unauthorized.example' })
    .expect(401)
})

test('blog likes can be updated', async () => {
  const blog = await new Blog({ title: 'Update likes', url: 'https://update.example', user: user._id }).save()
  const response = await api.put(`/api/blogs/${blog.id}`).send({ likes: 22 }).expect(200)
  assert.equal(response.body.likes, 22)
})

test('GET /api/users and GET /api/blogs remain public', async () => {
  await api.get('/api/users').expect(200)
  await api.get('/api/blogs').expect(200)
})

test('4.13: deleting a blog without a token returns 401', async () => {
  const blog = await new Blog({ title: 'No token delete', url: 'https://no-token-delete.example', user: user._id }).save()
  await api.delete(`/api/blogs/${blog.id}`).expect(401)
  assert.ok(await Blog.findById(blog.id))
})

test('4.13: deleting a non-existent blog returns 404', async () => {
  const missingId = new mongoose.Types.ObjectId()
  await api.delete(`/api/blogs/${missingId}`).set('Authorization', `Bearer ${token}`).expect(404)
})

test('4.14: updating likes returns the updated blog', async () => {
  const blog = await new Blog({ title: 'Update', url: 'https://update-likes.example', user: user._id }).save()
  const response = await api.put(`/api/blogs/${blog.id}`).send({ likes: 10 }).expect(200)
  assert.equal(response.body.likes, 10)
  assert.equal((await Blog.findById(blog.id)).likes, 10)
})

test('4.14: updating a non-existent blog returns 404', async () => {
  const missingId = new mongoose.Types.ObjectId()
  await api.put(`/api/blogs/${missingId}`).send({ likes: 10 }).expect(404)
})

test('4.14: negative likes are rejected', async () => {
  const blog = await new Blog({ title: 'Negative', url: 'https://negative.example', user: user._id }).save()
  await api.put(`/api/blogs/${blog.id}`).send({ likes: -1 }).expect(400)
})

test('user creation requires a non-empty name', async () => {
  await api.post('/api/users').send({ username: 'validuser', name: ' ', password: 'secret123' }).expect(400)
})
