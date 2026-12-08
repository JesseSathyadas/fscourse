import {useAnecdoteStore} from '../store'
const AnecdoteList=()=>{
 const anecdotes=useAnecdoteStore(s=>s.anecdotes)
 const vote=useAnecdoteStore(s=>s.vote)
 return <ul>{[...anecdotes].sort((a,b)=>b.votes-a.votes).map(a=><li key={a.id}><p>{a.content}</p><p>has {a.votes} votes <button onClick={()=>vote(a.id)}>vote</button></p></li>)}</ul>
}
export default AnecdoteList
