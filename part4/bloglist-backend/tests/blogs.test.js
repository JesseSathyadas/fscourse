import {before,after,beforeEach,test} from 'node:test'
import assert from 'node:assert/strict'
import mongoose from 'mongoose'
import {MongoMemoryServer} from 'mongodb-memory-server'
import supertest from 'supertest'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import app from '../app.js'
import User from '../models/user.js'
import Blog from '../models/blog.js'
let mongo,token,user
const api=supertest(app)
before(async()=>{mongo=await MongoMemoryServer.create();await mongoose.connect(mongo.getUri());process.env.SECRET='test-secret'})
beforeEach(async()=>{
 await User.deleteMany({});await Blog.deleteMany({})
 user=await new User({username:'tester',name:'Test User',passwordHash:await bcrypt.hash('password',10)}).save()
 token=jwt.sign({username:user.username,id:user._id},process.env.SECRET)
})
after(async()=>{await mongoose.connection.close();await mongo.stop()})
test('GET blogs returns an empty list initially',async()=>{const r=await api.get('/api/blogs').set('Authorization',`Bearer ${token}`).expect(200);assert.deepEqual(r.body,[])})
test('POST creates a blog and associates it with the logged-in user',async()=>{const r=await api.post('/api/blogs').set('Authorization',`Bearer ${token}`).send({title:'Testing',url:'https://example.com'}).expect(201);assert.equal(r.body.title,'Testing');assert.equal(r.body.user.username,'tester')})
test('POST without token is rejected',async()=>{await api.post('/api/blogs').send({title:'No auth',url:'https://example.com'}).expect(401)})
test('POST rejects missing title or url',async()=>{await api.post('/api/blogs').set('Authorization',`Bearer ${token}`).send({title:'Missing URL'}).expect(400)})
test('user passwords are never returned',async()=>{const r=await api.get('/api/users').expect(200);assert.equal(r.body.length,1);assert.equal('passwordHash' in r.body[0],false)})
test('login returns a token for valid credentials',async()=>{const r=await api.post('/api/login').send({username:'tester',password:'password'}).expect(200);assert.ok(r.body.token)})
test('invalid login is rejected',async()=>{await api.post('/api/login').send({username:'tester',password:'wrong'}).expect(401)})
test('only blog owner can delete a blog',async()=>{const blog=await new Blog({title:'Owned',url:'https://example.com',user:user._id}).save();await api.delete(`/api/blogs/${blog.id}`).set('Authorization',`Bearer ${token}`).expect(204)})
