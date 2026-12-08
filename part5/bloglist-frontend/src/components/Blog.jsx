import {useState} from 'react'
const Blog=({blog,onLike,onRemove,currentUser})=>{
 const [details,setDetails]=useState(false)
 const owned=blog.user?.username===currentUser?.username
 return <article className="blog">
  <div className="blog-summary"><strong>{blog.title}</strong> {blog.author}
   <button type="button" onClick={()=>setDetails(v=>!v)}>{details?'hide':'view'}</button>
  </div>
  {details&&<div className="blog-details">
   <a href={blog.url} target="_blank" rel="noreferrer">{blog.url}</a>
   <p>{blog.likes} likes <button type="button" onClick={()=>onLike(blog)}>like</button></p>
   <p>Added by {blog.user?.name || blog.user?.username || 'unknown'}</p>
   {owned&&<button type="button" onClick={()=>onRemove(blog)}>remove</button>}
  </div>}
 </article>
}
export default Blog
