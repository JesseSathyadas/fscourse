import { useState } from 'react'
import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'

const Blog = ({ blog, onLike, onRemove, currentUser }) => {
  const [details, setDetails] = useState(false)
  const owned = blog.user?.username === currentUser?.username
  return (
    <article className="blog" data-testid="blog">
      <div className="blog-summary">
        <strong><Link to={`/blogs/${blog.id}`}>{blog.title}</Link></strong>
        <span>{blog.author}</span>
        <button type="button" aria-expanded={details} onClick={() => setDetails(value => !value)}>{details ? 'hide' : 'view'}</button>
      </div>
      {details && <div className="blog-details">
        <a href={blog.url} target="_blank" rel="noreferrer">{blog.url}</a>
        <p><span>{blog.likes} likes</span> <button type="button" onClick={() => onLike(blog)}>like</button></p>
        <p>Added by {blog.user?.name || blog.user?.username || 'unknown'}</p>
        {owned && <button type="button" onClick={() => onRemove(blog)}>remove</button>}
      </div>}
    </article>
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
