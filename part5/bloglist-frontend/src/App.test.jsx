import { describe, it, expect, vi } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Blog from './components/Blog'
import BlogView from './components/BlogView'
import Togglable from './components/Togglable'
import React, { createRef } from 'react'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import Notification from './components/Notification'

const blog = {
  id: '1', title: 'Testing React', author: 'Jesse',
  url: 'https://example.com', likes: 5,
  user: { username: 'jesse', name: 'Jesse' },
}
const renderBlog = props => render(
  <MemoryRouter><Blog blog={blog} onLike={vi.fn()} onRemove={vi.fn()} currentUser={{ username: 'jesse' }} {...props} /></MemoryRouter>,
)

describe('Blog component', () => {
  it('renders title and author but hides details by default', () => {
    renderBlog()
    expect(screen.getByText('Testing React')).toBeInTheDocument()
    expect(screen.queryByText('5 likes')).not.toBeInTheDocument()
  })
  it('shows details when view is clicked and hides them again', async () => {
    const user = userEvent.setup()
    renderBlog()
    await user.click(screen.getByRole('button', { name: 'view' }))
    expect(screen.getByText('5 likes')).toBeInTheDocument()
    expect(screen.getByText('https://example.com')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'hide' }))
    expect(screen.queryByText('5 likes')).not.toBeInTheDocument()
  })
  it('calls like handler with the blog', async () => {
    const user = userEvent.setup()
    const onLike = vi.fn()
    renderBlog({ onLike })
    await user.click(screen.getByRole('button', { name: 'view' }))
    await user.click(screen.getByRole('button', { name: 'like' }))
    expect(onLike).toHaveBeenCalledWith(blog)
  })
  it('shows remove only to the blog owner', () => {
    const { rerender } = renderBlog()
    expect(screen.queryByRole('button', { name: 'remove' })).not.toBeInTheDocument()
    rerender(<MemoryRouter><Blog blog={blog} onLike={vi.fn()} onRemove={vi.fn()} currentUser={{ username: 'someone-else' }} /></MemoryRouter>)
    expect(screen.queryByRole('button', { name: 'remove' })).not.toBeInTheDocument()
  })
})

describe('BlogForm', () => {
  it('submits title, author and url', async () => {
    const user = userEvent.setup()
    const create = vi.fn().mockResolvedValue(true)
    render(<BlogForm onCreate={create} />)
    await user.type(screen.getByLabelText('Title'), 'A blog')
    await user.type(screen.getByLabelText('Author'), 'Jesse')
    await user.type(screen.getByLabelText('URL'), 'https://example.com')
    await user.click(screen.getByRole('button', { name: 'Create' }))
    expect(create).toHaveBeenCalledWith({ title: 'A blog', author: 'Jesse', url: 'https://example.com' })
  })
})

describe('LoginForm', () => {
  it('submits the username and password', async () => {
    const user = userEvent.setup()
    const onLogin = vi.fn()
    render(<LoginForm onLogin={onLogin} />)
    await user.type(screen.getByLabelText('Username'), 'jesse')
    await user.type(screen.getByLabelText('Password'), 'secret')
    await user.click(screen.getByRole('button', { name: 'Login' }))
    expect(onLogin).toHaveBeenCalledWith({ username: 'jesse', password: 'secret' })
  })
})

describe('Notification', () => {
  it('renders a success message accessibly', () => {
    render(<Notification message="Blog added" />)
    expect(screen.getByRole('alert')).toHaveTextContent('Blog added')
    expect(screen.getByRole('alert')).toHaveClass('success')
  })
  it('renders an error notification', () => {
    render(<Notification message="Login failed" type="error" />)
    expect(screen.getByRole('alert')).toHaveClass('error')
  })
  it('renders nothing when there is no message', () => {
    const { container } = render(<Notification />)
    expect(container.firstChild).toBeNull()
  })
})

describe('BlogView access control (exercise 5.27)', () => {
  const viewBlog = { ...blog, user: { username: 'creator', name: 'Creator' } }

  it('shows blog information and likes to unauthenticated users without action buttons', () => {
    render(<MemoryRouter><BlogView blog={viewBlog} user={null} onLike={vi.fn()} onRemove={vi.fn()} /></MemoryRouter>)
    expect(screen.getByText('Testing React')).toBeInTheDocument()
    expect(screen.getByText('5 likes')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'like' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'remove' })).not.toBeInTheDocument()
  })

  it('shows only the like button to an authenticated non-owner', () => {
    render(<MemoryRouter><BlogView blog={viewBlog} user={{ username: 'reader' }} onLike={vi.fn()} onRemove={vi.fn()} /></MemoryRouter>)
    expect(screen.getByRole('button', { name: 'like' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'remove' })).not.toBeInTheDocument()
  })

  it('shows like and remove buttons to the blog creator', () => {
    render(<MemoryRouter><BlogView blog={viewBlog} user={{ username: 'creator' }} onLike={vi.fn()} onRemove={vi.fn()} /></MemoryRouter>)
    expect(screen.getByRole('button', { name: 'like' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'remove' })).toBeInTheDocument()
  })
})

describe('Togglable component (props.children and refs)', () => {
  it('renders children only after the toggle button is clicked', async () => {
    const user = userEvent.setup()
    render(<Togglable buttonLabel="show form"><p>Child content</p></Togglable>)
    expect(screen.queryByText('Child content')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'show form' }))
    expect(screen.getByText('Child content')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(screen.queryByText('Child content')).not.toBeInTheDocument()
  })

  it('exposes toggleVisibility through a forwarded ref', async () => {
    const ref = createRef()
    render(<Togglable buttonLabel="show" ref={ref}><p>Ref content</p></Togglable>)
    expect(screen.queryByText('Ref content')).not.toBeInTheDocument()
    await act(async () => {
      ref.current.toggleVisibility()
    })
    expect(screen.getByText('Ref content')).toBeInTheDocument()
  })
})
