import {notFound} from 'next/navigation'
import {getBlog} from '../../services/blogs.js'
import {incrementLikes} from '../../actions/blogs'
export const dynamic='force-dynamic'
export default async function BlogPage({params}:{params:Promise<{id:string}>}){
 const {id}=await params
 const blog=getBlog(Number(id))
 if(!blog)notFound()
 return <main><h1>{blog.title}</h1><p>Author: {blog.author||'Unknown author'}</p><p><a href={blog.url} target="_blank" rel="noreferrer">{blog.url}</a></p><p>{blog.likes} likes</p><form action={incrementLikes}><input type="hidden" name="id" value={blog.id}/><button type="submit">Like</button></form></main>
}
