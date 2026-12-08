import {useState} from 'react'
import {useAnecdoteStore} from '../store'
const AnecdoteForm=()=>{
 const [content,setContent]=useState('')
 const add=useAnecdoteStore(s=>s.add)
 const submit=e=>{e.preventDefault();const value=content.trim();if(value){add(value);setContent('')}}
 return <form onSubmit={submit}><label>New anecdote<input value={content} onChange={e=>setContent(e.target.value)} /></label><button type="submit">Add</button></form>
}
export default AnecdoteForm
