import express from 'express'
import Blog from '../models/blog.js'
import middleware from '../utils/middleware.js'

const router = express.Router()

router.get('/', async (_request, response, next) => {
  try {
    const blogs = await Blog.find({}).populate('user', { username: 1, name: 1 })
    response.json(blogs)
  } catch (error) {
    next(error)
  }
})

router.post('/', middleware.userExtractor, async (request, response, next) => {
  try {
    const { title, author, url, likes = 0 } = request.body

    if (!request.user) {
      return response.status(401).json({ error: 'authentication required' })
    }
    if (!title || !url) {
      return response.status(400).json({ error: 'title and url are required' })
    }

    const blog = new Blog({
      title,
      author,
      url,
      likes,
      user: request.user._id,
    })
    const savedBlog = await blog.save()
    await savedBlog.populate('user', { username: 1, name: 1 })
    response.status(201).json(savedBlog)
  } catch (error) {
    next(error)
  }
})

router.delete('/:id', middleware.userExtractor, async (request, response, next) => {
  try {
    const blog = await Blog.findById(request.params.id)

    if (!request.user) {
      return response.status(401).json({ error: 'authentication required' })
    }
    if (!blog) {
      return response.status(404).json({ error: 'blog not found' })
    }
    if (blog.user.toString() !== request.user._id.toString()) {
      return response.status(403).json({ error: 'only the creator can delete this blog' })
    }

    await blog.deleteOne()
    response.status(204).end()
  } catch (error) {
    next(error)
  }
})

router.put('/:id', async (request, response, next) => {
  try {
    const updatedBlog = await Blog.findByIdAndUpdate(
      request.params.id,
      { likes: request.body.likes },
      { new: true, runValidators: true, context: 'query' },
    )

    if (!updatedBlog) {
      return response.status(404).json({ error: 'blog not found' })
    }
    response.json(updatedBlog)
  } catch (error) {
    next(error)
  }
})

export default router
