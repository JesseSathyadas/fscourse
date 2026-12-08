import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'

const BlogView = ({ blog, user, onLike, onRemove }) => {
  if (!blog) return <p>Blog not found. <Link to="/">Back to blogs</Link></p>
  const owned = user && blog.user?.username === user.username
  return (
    <main className="blog-detail-page" data-testid="blog-detail">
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
BlogView.propTypes = {
  blog: PropTypes.shape({
    id: PropTypes.string.isRequired, title: PropTypes.string.isRequired,
    author: PropTypes.string, url: PropTypes.string.isRequired, likes: PropTypes.number.isRequired,
    user: PropTypes.shape({ username: PropTypes.string, name: PropTypes.string }),
  }),
  user: PropTypes.shape({ username: PropTypes.string }),
  onLike: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
}
export default BlogView
