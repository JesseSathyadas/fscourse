import {useEffect,useMemo,useState} from 'react'
import axios from 'axios'
const api=axios.create({baseURL:'/api/persons'})
const App=()=>{
 const [persons,setPersons]=useState([]),[name,setName]=useState(''),[number,setNumber]=useState(''),[filter,setFilter]=useState(''),[message,setMessage]=useState('')
 useEffect(()=>{api.get('/').then(r=>setPersons(r.data)).catch(()=>setMessage('Could not connect to the phonebook API'))},[])
 const visible=useMemo(()=>persons.filter(p=>p.name.toLowerCase().includes(filter.toLowerCase())),[persons,filter])
 const submit=async e=>{
  e.preventDefault()
  const existing=persons.find(p=>p.name.toLowerCase()===name.trim().toLowerCase())
  try{
   if(existing){if(!window.confirm(`${name} is already in the phonebook. Replace the old number?`))return;const r=await api.put(`/${existing.id}`,{name,number});setPersons(old=>old.map(p=>p.id===existing.id?r.data:p))}
   else{const r=await api.post('/',{name,number});setPersons(old=>old.concat(r.data))}
   setName('');setNumber('');setMessage('Saved successfully')
  }catch(error){setMessage(error.response?.data?.error||'Could not save entry')}
 }
 const remove=async person=>{if(!window.confirm(`Delete ${person.name}?`))return;try{await api.delete(`/${person.id}`);setPersons(old=>old.filter(p=>p.id!==person.id))}catch{setMessage('Could not delete entry')}}
 return <main><h1>Phonebook</h1><p role="status">{message}</p><label>Filter shown with<input value={filter} onChange={e=>setFilter(e.target.value)}/></label><h2>Add a new entry</h2><form onSubmit={submit}><label>Name<input value={name} onChange={e=>setName(e.target.value)} required minLength="3"/></label><label>Number<input value={number} onChange={e=>setNumber(e.target.value)} required pattern="\d{2,3}-\d+" placeholder="040-123456"/></label><button type="submit">Add</button></form><h2>Numbers</h2><ul>{visible.map(p=><li key={p.id}>{p.name} {p.number} <button onClick={()=>remove(p)}>delete</button></li>)}</ul></main>
}
export default App
