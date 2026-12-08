import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/user.js'

const router = express.Router()

router.post('/', async (request, response, next) => {
  try {
    const { username, password } = request.body
    if (!username || !password) {
      return response.status(401).json({ error: 'invalid username or password' })
    }

    const user = await User.findOne({ username })
    const passwordCorrect = user
      ? await bcrypt.compare(password, user.passwordHash)
      : false

    if (!passwordCorrect) {
      return response.status(401).json({ error: 'invalid username or password' })
    }

    const userForToken = {
      username: user.username,
      id: user._id.toString(),
    }
    const token = jwt.sign(userForToken, process.env.SECRET, { expiresIn: '1h' })

    response.status(200).json({ token, username: user.username, name: user.name })
  } catch (error) {
    next(error)
  }
})

export default router
