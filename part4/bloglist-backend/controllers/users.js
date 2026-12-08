import express from 'express'
import bcrypt from 'bcryptjs'
import User from '../models/user.js'

const router = express.Router()

router.get('/', async (_request, response, next) => {
  try {
    const users = await User.find({}).populate('blogs')
    response.json(users)
  } catch (error) {
    next(error)
  }
})

router.post('/', async (request, response, next) => {
  try {
    const { username, name, password } = request.body

    if (
      typeof username !== 'string' ||
      typeof password !== 'string' ||
      username.trim().length < 3 ||
      password.length < 3 ||
      typeof name !== 'string' ||
      !name.trim()
    ) {
      return response.status(400).json({
        error: 'username and password must be at least 3 characters and name is required',
      })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const user = await new User({
      username: username.trim(),
      name: name.trim(),
      passwordHash,
    }).save()

    response.status(201).json(user)
  } catch (error) {
    next(error)
  }
})

export default router
