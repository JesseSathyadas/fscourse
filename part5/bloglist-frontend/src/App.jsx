import {useEffect,useState} from 'react'
import {BrowserRouter,Link,Route,Routes,useNavigate} from 'react-router-dom'
import api from './services/api'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import Notification from './components/Notification'
const Login=({onLogin})=>{
 const [username,setUsername]=useState(''),[password,setPassword]=useState('')
 return <form aria-label="login" onSubmit={e=>{e.preventDefault();onLogin({username,password})}}>
  <label>Username<input value={username} onChange={e=>setUsername(e.target.value)} /></label>
  <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} /></label>
  <button type="submit">Login</button>
 </form>
}
const Dashboard=({user,blogs,onCreate,onLike,onRemove,onLogout})=><main>
 <h2>Blogs</h2><p>Logged in as {user.name} <button onClick={onLogout}>Logout</button></p>
 <details><summary>Create new blog</summary><BlogForm onCreate={onCreate}/></details>
 <section aria-label="blog list">{[...blogs].sort((a,b)=>b.likes-a.likes).map(blog=><Blog key={blog.id} blog={blog} onLike={onLike} onRemove={onRemove} currentUser={user}/>)}</section>
 </main>
const AppContent=()=>{
 const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('bloglist-user'))}catch{return null}})
 const [blogs,setBlogs]=useState([]),[notice,setNotice]=useState(null)
 const navigate=useNavigate()
 useEffect(()=>{if(user){api.setToken(user.token);api.getAll().then(setBlogs).catch(()=>setNotice({message:'Could not load blogs',type:'error'}))}},[user])
 const notify=(message,type='success')=>{setNotice({message,type});window.setTimeout(()=>setNotice(null),4000)}
 const login=async credentials=>{try{const result=await api.login(credentials);const saved={...result,token:result.token};localStorage.setItem('bloglist-user',JSON.stringify(saved));setUser(saved);api.setToken(saved.token);notify('Welcome back')}catch{notify('Invalid username or password','error')}}
 const create=async blog=>{try{const saved=await api.create(blog);setBlogs(old=>old.concat(saved));notify(`Added ${saved.title}`)}catch{notify('Could not create blog','error')}}
 const like=async blog=>{try{const updated=await api.update(blog.id,{likes:blog.likes+1});setBlogs(old=>old.map(item=>item.id===updated.id?updated:item))}catch{notify('Could not update likes','error')}}
 const remove=async blog=>{if(!window.confirm(`Remove ${blog.title}?`))return;try{await api.remove(blog.id);setBlogs(old=>old.filter(item=>item.id!==blog.id));notify('Blog removed')}catch{notify('Could not remove blog','error')}}
 const logout=()=>{localStorage.removeItem('bloglist-user');api.setToken(null);setUser(null);setBlogs([]);navigate('/')}
 return <div className="container"><nav><Link to="/">Home</Link> | <Link to="/blogs">Blogs</Link></nav><Notification message={notice?.message} type={notice?.type}/>
 <Routes><Route path="/" element={<h1>Bloglist</h1>}/><Route path="/blogs" element={user?<Dashboard user={user} blogs={blogs} onCreate={create} onLike={like} onRemove={remove} onLogout={logout}/>:<Login onLogin={login}/>}/><Route path="*" element={<h2>Page not found</h2>}/></Routes></div>
}
const App=()=> <BrowserRouter><AppContent/></BrowserRouter>
export default App
