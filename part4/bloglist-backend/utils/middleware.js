import jwt from 'jsonwebtoken'
import User from '../models/user.js'

const requestLogger = (request, _response, next) => {
  if (process.env.NODE_ENV !== 'test') {
    console.log(request.method, request.path)
  }
  next()
}

const tokenExtractor = (request, _response, next) => {
  const authorization = request.get('authorization')
  request.token = authorization?.startsWith('Bearer ')
    ? authorization.slice(7)
    : null
  next()
}

const userExtractor = async (request, response, next) => {
  if (!request.token) {
    return response.status(401).json({ error: 'token missing' })
  }

  let decodedToken
  try {
    decodedToken = jwt.verify(request.token, process.env.SECRET)
  } catch {
    return response.status(401).json({ error: 'invalid token' })
  }

  try {
    const user = await User.findById(decodedToken.id)
    if (!user) {
      return response.status(401).json({ error: 'user not found' })
    }
    request.user = user
    next()
  } catch (error) {
    next(error)
  }
}

const unknownEndpoint = (_request, response) => {
  response.status(404).json({ error: 'unknown endpoint' })
}

const errorHandler = (error, _request, response, next) => {
  if (error.name === 'CastError') {
    return response.status(400).json({ error: 'malformatted id' })
  }
  if (error.name === 'ValidationError') {
    return response.status(400).json({ error: error.message })
  }
  if (error.code === 11000) {
    return response.status(400).json({ error: 'username must be unique' })
  }
  if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
    return response.status(401).json({ error: 'invalid token' })
  }
  if (response.headersSent) {
    return next(error)
  }
  console.error(error)
  return response.status(500).json({ error: 'internal server error' })
}

export default { requestLogger, tokenExtractor, userExtractor, unknownEndpoint, errorHandler }
