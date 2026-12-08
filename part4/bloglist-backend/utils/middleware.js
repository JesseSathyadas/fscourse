import jwt from 'jsonwebtoken'
import User from '../models/user.js'
const requestLogger = (req, _res, next) => { if (process.env.NODE_ENV !== 'test') console.log(req.method, req.path); next() }
const tokenExtractor = (req, _res, next) => { const auth = req.get('authorization'); req.token = auth?.startsWith('Bearer ') ? auth.slice(7) : null; next() }
const userExtractor = async (req, res, next) => {
  try {
    if (!req.token) return res.status(401).json({ error: 'token missing' })
    const decoded = jwt.verify(req.token, process.env.SECRET)
    req.user = await User.findById(decoded.id)
    if (!req.user) return res.status(401).json({ error: 'user not found' })
    next()
  } catch { return res.status(401).json({ error: 'invalid token' }) }
}
const unknownEndpoint = (_req,res) => res.status(404).json({ error:'unknown endpoint' })
const errorHandler = (error,_req,res,next) => {
  if (error.name === 'CastError') return res.status(400).json({error:'malformatted id'})
  if (error.name === 'ValidationError') return res.status(400).json({error:error.message})
  if (error.code === 11000) return res.status(400).json({error:'username must be unique'})
  if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') return res.status(401).json({error:'invalid token'})
  if (res.headersSent) return next(error)
  console.error(error)
  return res.status(500).json({error:'internal server error'})
}
export default {requestLogger,tokenExtractor,userExtractor,unknownEndpoint,errorHandler}
