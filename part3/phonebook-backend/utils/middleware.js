const requestLogger = (request, _response, next) => {
  if (request.method !== 'GET' || request.path !== '/api/persons') {
    console.log(request.method, request.path, request.body)
  }
  next()
}

const unknownEndpoint = (_request, response) => {
  response.status(404).json({ error: 'unknown endpoint' })
}

const errorHandler = (error, _request, response, next) => {
  console.error(error.message)
  if (error.name === 'CastError') return response.status(400).json({ error: 'malformatted id' })
  if (error.name === 'ValidationError') return response.status(400).json({ error: error.message })
  if (error.code === 11000) return response.status(409).json({ error: 'value must be unique' })
  if (response.headersSent) return next(error)
  return response.status(500).json({ error: 'internal server error' })
}

export default { requestLogger, unknownEndpoint, errorHandler }
