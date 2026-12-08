import { useEffect, useState } from 'react'
import { BrowserRouter, Link, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import api from './services/api'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import Notification from './components/Notification'

const Dashboard = ({ user, blogs, onCreate, onLike, onRemove, onLogout }) => {
  const [showForm, setShowForm] = useState(false)
  return (
    <main>
      <h2>Blogs</h2>
      <p>Logged in as <strong>{user.name}</strong> ({user.username}) <button onClick={onLogout}>Logout</button></p>
      {!showForm && <button onClick={() => setShowForm(true)}>Create new blog</button>}
      {showForm && <BlogForm onCreate={async blog => { await onCreate(blog); setShowForm(false) }} onCancel={() => setShowForm(false)} />}
      <section aria-label="blog list">
        {[...blogs].sort((a, b) => b.likes - a.likes).map(blog => (
          <Blog key={blog.id} blog={blog} onLike={onLike} onRemove={onRemove} currentUser={user} />
        ))}
      </section>
    </main>
  )
}

const BlogDetails = ({ blogs, onLike, onRemove, user }) => {
  const { id } = useParams()
  const blog = blogs.find(item => item.id === id)
  if (!blog) return <p>Blog not found. <Link to="/blogs">Back to blogs</Link></p>
  return <main>
    <h2>{blog.title}</h2>
    <p>By {blog.author}</p>
    <a href={blog.url} target="_blank" rel="noreferrer">{blog.url}</a>
    <p>{blog.likes} likes <button onClick={() => onLike(blog)}>like</button></p>
    <p>Added by {blog.user?.name || blog.user?.username || 'unknown'}</p>
    {blog.user?.username === user?.username && <button onClick={() => onRemove(blog)}>remove</button>}
    <p><Link to="/blogs">Back to blogs</Link></p>
  </main>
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
    if (user) {
      api.getAll().then(setBlogs).catch(() => setNotice({ message: 'Could not load blogs', type: 'error' }))
    } else {
      setBlogs([])
    }
  }, [user])

  useEffect(() => {
    if (!notice) return undefined
    const timer = window.setTimeout(() => setNotice(null), 4000)
    return () => window.clearTimeout(timer)
  }, [notice])

  const notify = (message, type = 'success') => setNotice({ message, type })

  const login = async credentials => {
    try {
      const result = await api.login(credentials)
      const saved = { ...result, token: result.token }
      localStorage.setItem('bloglist-user', JSON.stringify(saved))
      api.setToken(saved.token)
      setUser(saved)
      notify('Welcome back')
      navigate('/blogs')
    } catch {
      notify('Invalid username or password', 'error')
    }
  }

  const create = async blog => {
    try {
      const saved = await api.create(blog)
      setBlogs(old => old.concat(saved))
      notify(`Added ${saved.title}`)
    } catch {
      notify('Could not create blog', 'error')
      throw new Error('Blog creation failed')
    }
  }

  const like = async blog => {
    try {
      const updated = await api.update(blog.id, { ...blog, user: blog.user?.id || blog.user?._id || blog.user, likes: blog.likes + 1 })
      setBlogs(old => old.map(item => item.id === updated.id ? { ...updated, user: blog.user } : item))
    } catch {
      notify('Could not update likes', 'error')
    }
  }

  const remove = async blog => {
    if (!window.confirm(`Remove ${blog.title}?`)) return
    try {
      await api.remove(blog.id)
      setBlogs(old => old.filter(item => item.id !== blog.id))
      notify('Blog removed')
      navigate('/blogs')
    } catch {
      notify('Could not remove blog', 'error')
    }
  }

  const logout = () => {
    localStorage.removeItem('bloglist-user')
    api.setToken(null)
    setUser(null)
    setBlogs([])
    notify('Logged out')
    navigate('/')
  }

  return (
    <div className="container">
      <nav className="navigation">
        <Link to="/">Home</Link>
        <Link to="/blogs">Blogs</Link>
        {user && <Link to="/users">Authors</Link>}
      </nav>
      <Notification message={notice?.message} type={notice?.type} />
      <Routes>
        <Route path="/" element={<h1>Bloglist</h1>} />
        <Route path="/blogs" element={user
          ? <Dashboard user={user} blogs={blogs} onCreate={create} onLike={like} onRemove={remove} onLogout={logout} />
          : <LoginForm onLogin={login} />} />
        <Route path="/blogs/:id" element={user
          ? <BlogDetails blogs={blogs} onLike={like} onRemove={remove} user={user} />
          : <LoginForm onLogin={login} />} />
        <Route path="/users" element={user ? <Users blogs={blogs} /> : <LoginForm onLogin={login} />} />
        <Route path="*" element={<h2>Page not found</h2>} />
      </Routes>
    </div>
  )
}

const App = () => <BrowserRouter><AppContent /></BrowserRouter>
export default App
