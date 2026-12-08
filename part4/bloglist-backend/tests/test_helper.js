import Blog from '../models/blog.js'
import User from '../models/user.js'

const blogsInDb = async () => {
  const blogs = await Blog.find({}).populate('user', { username: 1, name: 1 })
  return blogs.map(blog => blog.toJSON())
}

const usersInDb = async () => {
  const users = await User.find({}).populate('blogs')
  return users.map(user => user.toJSON())
}

const nonExistingBlogId = async () => {
  const blog = await new Blog({
    title: 'Temporary blog',
    url: 'https://temporary.example',
    user: (await User.findOne({}))._id,
  }).save()
  const id = blog._id.toString()
  await blog.deleteOne()
  return id
}

export default { blogsInDb, usersInDb, nonExistingBlogId }
