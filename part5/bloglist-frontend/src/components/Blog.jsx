import { useState } from 'react'
import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import styled from 'styled-components'

const Card = styled.article`
  background: white; border: 1px solid #dfe5ef; border-radius: 12px;
  padding: 1rem 1.2rem; margin: .8rem 0; box-shadow: 0 5px 18px #14213d0c;
  .blog-summary { display: flex; align-items: center; gap: .8rem; }
  .blog-summary strong { flex: 1; }
  .blog-details { margin-top: .9rem; padding-top: .7rem; border-top: 1px solid #edf0f5; }
  button { padding: .45rem .85rem; border: 0; border-radius: 7px; background: #2457d6; color: white; cursor: pointer; }
`

const Blog = ({ blog, onLike, onRemove, currentUser }) => {
  const [details, setDetails] = useState(false)
  const owned = blog.user?.username === currentUser?.username
  return (
    <Card className="blog" data-testid="blog">
      <div className="blog-summary">
        <strong><Link to={`/blogs/${blog.id}`}>{blog.title}</Link></strong>
        <span>{blog.author}</span>
        <button type="button" aria-expanded={details} onClick={() => setDetails(value => !value)}>{details ? 'hide' : 'view'}</button>
      </div>
      {details && <div className="blog-details">
        <a href={blog.url} target="_blank" rel="noreferrer">{blog.url}</a>
        <p><span>{blog.likes} likes</span> {currentUser && <button type="button" onClick={() => onLike(blog)}>like</button>}</p>
        <p>Added by {blog.user?.name || blog.user?.username || 'unknown'}</p>
        {owned && <button type="button" onClick={() => onRemove(blog)}>remove</button>}
      </div>}
    </Card>
  )
}
Blog.propTypes = {
  blog: PropTypes.shape({
    id: PropTypes.string.isRequired, title: PropTypes.string.isRequired,
    author: PropTypes.string, url: PropTypes.string.isRequired,
    likes: PropTypes.number.isRequired,
    user: PropTypes.shape({ username: PropTypes.string, name: PropTypes.string }),
  }).isRequired,
  onLike: PropTypes.func.isRequired, onRemove: PropTypes.func.isRequired,
  currentUser: PropTypes.shape({ username: PropTypes.string }),
}
export default Blog
