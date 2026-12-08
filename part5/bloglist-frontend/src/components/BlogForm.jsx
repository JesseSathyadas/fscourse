import {useState} from 'react'
const BlogForm=({onCreate})=>{
 const [title,setTitle]=useState(''),[author,setAuthor]=useState(''),[url,setUrl]=useState('')
 const submit=async e=>{e.preventDefault();await onCreate({title,author,url});setTitle('');setAuthor('');setUrl('')}
 return <form onSubmit={submit} aria-label="create blog">
  <label>Title<input value={title} onChange={e=>setTitle(e.target.value)} required /></label>
  <label>Author<input value={author} onChange={e=>setAuthor(e.target.value)} /></label>
  <label>URL<input type="url" value={url} onChange={e=>setUrl(e.target.value)} required /></label>
  <button type="submit">Create</button>
 </form>
}
export default BlogForm
