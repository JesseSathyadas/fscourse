import Link from 'next/link'
import {getBlogs} from '../services/blogs.js'
export const dynamic='force-dynamic'
export default async function BlogsPage({searchParams}:{searchParams:Promise<{filter?:string}>}){
 const {filter=''}=await searchParams
 const normalized=filter.trim().toLowerCase()
 const blogs=getBlogs().filter(blog=>blog.title.toLowerCase().includes(normalized)).sort((a,b)=>b.likes-a.likes)
 return <main><h1>Blogs</h1>
 <form action="/blogs" className="row"><label>Search by title<input name="filter" defaultValue={filter} placeholder="Search blogs"/></label><button type="submit">Search</button></form>
 <p className="muted">{blogs.length} result(s)</p>
 {blogs.map(blog=><article key={blog.id}><h2><Link href={`/blogs/${blog.id}`}>{blog.title}</Link></h2><p>By {blog.author||'Unknown author'} · {blog.likes} likes</p></article>)}
 <p><Link href="/blogs/new">Create a new blog</Link></p></main>
}
