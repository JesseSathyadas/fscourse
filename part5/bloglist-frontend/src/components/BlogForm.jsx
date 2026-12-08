import { useState } from 'react'
import PropTypes from 'prop-types'

const BlogForm = ({ onCreate, onCancel }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const submit = async event => {
    event.preventDefault()
    await onCreate({ title, author, url })
    setTitle('')
    setAuthor('')
    setUrl('')
  }
  return (
    <form onSubmit={submit} aria-label="create blog">
      <label htmlFor="blog-title">Title</label>
      <input id="blog-title" value={title} onChange={({ target }) => setTitle(target.value)} required />
      <label htmlFor="blog-author">Author</label>
      <input id="blog-author" value={author} onChange={({ target }) => setAuthor(target.value)} />
      <label htmlFor="blog-url">URL</label>
      <input id="blog-url" type="url" value={url} onChange={({ target }) => setUrl(target.value)} required />
      <button type="submit">Create</button>
      {onCancel && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  )
}
BlogForm.propTypes = { onCreate: PropTypes.func.isRequired, onCancel: PropTypes.func }
export default BlogForm
