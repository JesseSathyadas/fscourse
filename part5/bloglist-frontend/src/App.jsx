import { useEffect, useState } from 'react'
import { BrowserRouter, Link, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import api from './services/api'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import Notification from './components/Notification'

const BlogList = ({ user, blogs, onLike, onRemove }) => (
  <main>
    <h2>Blogs</h2>
    <section aria-label="blog list">
      {[...blogs].sort((a, b) => b.likes - a.likes).map(blog => (
        <Blog key={blog.id} blog={blog} onLike={onLike} onRemove={onRemove} currentUser={user} />
      ))}
    </section>
  </main>
)

const BlogDetails = ({ blogs, onLike, onRemove, user }) => {
  const { id } = useParams()
  const blog = blogs.find(item => item.id === id)
  if (!blog) return <p>Blog not found. <Link to="/">Back to blogs</Link></p>
  const owned = user && blog.user?.username === user.username

  return (
    <main className="blog-detail-page">
      <h2>{blog.title}</h2>
      <p>By {blog.author}</p>
      <a href={blog.url} target="_blank" rel="noreferrer">{blog.url}</a>
      <p>{blog.likes} likes {user && <button onClick={() => onLike(blog)}>like</button>}</p>
      <p>Added by {blog.user?.name || blog.user?.username || 'unknown'}</p>
      {owned && <button onClick={() => onRemove(blog)}>remove</button>}
      <p><Link to="/">Back to blogs</Link></p>
    </main>
  )
}

const CreateBlog = ({ onCreate }) => {
  const navigate = useNavigate()
  return <main><h2>Create a new blog</h2><BlogForm onCreate={async blog => {
    const success = await onCreate(blog)
    if (success) navigate('/')
    return success
  }} /></main>
}

const Users = ({ blogs }) => {
  const users = [...new Map(blogs.filter(blog => blog.user).map(blog => [blog.user.username, blog.user])).values()]
  return <main><h2>Blog authors</h2><ul>{users.map(author => <li key={author.username}>{author.name || author.username}</li>)}</ul></main>
}

const AppContent = () => {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('bloglist-user')) } catch { return null }
  })
  const [blogs, setBlogs] = useState([])
  const [notice, setNotice] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    api.setToken(user?.token || null)
    api.getAll().then(setBlogs).catch(() => setNotice({ message: 'Could not load blogs', type: 'error' }))
  }, [user])

  useEffect(() => {
    if (!notice) return undefined
    const timer = window.setTimeout(() => setNotice(null), 4000)
    return () => window.clearTimeout(timer)
  }, [notice])

  const login = async credentials => {
    try {
      const result = await api.login(credentials)
      const saved = { ...result, token: result.token }
      localStorage.setItem('bloglist-user', JSON.stringify(saved))
      api.setToken(saved.token)
      setUser(saved)
      setNotice({ message: 'Welcome back', type: 'success' })
      navigate('/')
    } catch {
      setNotice({ message: 'Invalid username or password', type: 'error' })
    }
  }

  const create = async blog => {
    try {
      const saved = await api.create(blog)
      setBlogs(old => old.concat(saved))
      setNotice({ message: `Added ${saved.title}`, type: 'success' })
      return true
    } catch {
      setNotice({ message: 'Could not create blog', type: 'error' })
      return false
    }
  }

  const like = async blog => {
    if (!user) return
    try {
      const updated = await api.update(blog.id, {
        ...blog,
        user: blog.user?.id || blog.user?._id || blog.user,
        likes: blog.likes + 1,
      })
      setBlogs(old => old.map(item => item.id === updated.id ? { ...updated, user: blog.user } : item))
    } catch {
      setNotice({ message: 'Could not update likes', type: 'error' })
    }
  }

  const remove = async blog => {
    if (!window.confirm(`Remove ${blog.title}?`)) return
    try {
      await api.remove(blog.id)
      setBlogs(old => old.filter(item => item.id !== blog.id))
      setNotice({ message: 'Blog removed', type: 'success' })
      navigate('/')
    } catch {
      setNotice({ message: 'Could not remove blog', type: 'error' })
    }
  }

  const logout = () => {
    localStorage.removeItem('bloglist-user')
    api.setToken(null)
    setUser(null)
    setNotice({ message: 'Logged out', type: 'success' })
    navigate('/')
  }

  return (
    <div className="container">
      <nav className="navigation">
        <Link to="/">Blogs</Link>
        {user && <><Link to="/create">Create blog</Link><Link to="/users">Authors</Link></>}
        <span className="nav-spacer" />
        {user
          ? <span>Logged in as <strong>{user.name}</strong> <button onClick={logout}>Logout</button></span>
          : <Link to="/login">Login</Link>}
      </nav>
      <Notification message={notice?.message} type={notice?.type} />
      <Routes>
        <Route path="/" element={<BlogList user={user} blogs={blogs} onLike={like} onRemove={remove} />} />
        <Route path="/blogs" element={<BlogList user={user} blogs={blogs} onLike={like} onRemove={remove} />} />
        <Route path="/login" element={user ? <p>You are logged in.</p> : <LoginForm onLogin={login} />} />
        <Route path="/blogs/:id" element={<BlogDetails blogs={blogs} onLike={like} onRemove={remove} user={user} />} />
        <Route path="/create" element={user ? <CreateBlog onCreate={create} /> : <LoginForm onLogin={login} />} />
        <Route path="/users" element={user ? <Users blogs={blogs} /> : <LoginForm onLogin={login} />} />
        <Route path="*" element={<h2>Page not found</h2>} />
      </Routes>
    </div>
  )
}

const App = () => <BrowserRouter><AppContent /></BrowserRouter>
export default App
