import { useState } from 'react'
import PropTypes from 'prop-types'
import styled from 'styled-components'

const Form = styled.form`
  display: grid; gap: .7rem; max-width: 500px; padding: 1.5rem;
  background: white; border: 1px solid #dfe5ef; border-radius: 12px;
  box-shadow: 0 8px 28px #14213d12;
  label { font-weight: 650; color: #26334b; }
  input { width: 100%; padding: .7rem; border: 1px solid #cbd5e1; border-radius: 7px; }
  button { margin-top: .4rem; padding: .7rem 1rem; color: white; background: #2457d6; border: 0; border-radius: 7px; cursor: pointer; }
  button[type="button"] { background: #64748b; }
`

const BlogForm = ({ onCreate, onCancel }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const submit = async event => {
    event.preventDefault()
    const success = await onCreate({ title, author, url })
    if (success !== false) {
      setTitle('')
      setAuthor('')
      setUrl('')
    }
  }
  return (
    <Form onSubmit={submit} aria-label="create blog">
      <label htmlFor="blog-title">Title</label>
      <input id="blog-title" value={title} onChange={({ target }) => setTitle(target.value)} required />
      <label htmlFor="blog-author">Author</label>
      <input id="blog-author" value={author} onChange={({ target }) => setAuthor(target.value)} />
      <label htmlFor="blog-url">URL</label>
      <input id="blog-url" type="url" value={url} onChange={({ target }) => setUrl(target.value)} required />
      <button type="submit">Create</button>
      {onCancel && <button type="button" onClick={onCancel}>Cancel</button>}
    </Form>
  )
}
BlogForm.propTypes = { onCreate: PropTypes.func.isRequired, onCancel: PropTypes.func }
export default BlogForm
