import axios from 'axios'
const baseUrl=import.meta.env.VITE_API_URL || '/api'
const client=axios.create({baseURL:baseUrl})
let token=null
const setToken=value=>{token=value;if(value)client.defaults.headers.common.Authorization=`Bearer ${value}`;else delete client.defaults.headers.common.Authorization}
const getAll=async()=>{const r=await client.get('/blogs');return r.data}
const create=async blog=>{const r=await client.post('/blogs',blog);return r.data}
const update=async(id,blog)=>{const r=await client.put(`/blogs/${id}`,blog);return r.data}
const remove=async id=>client.delete(`/blogs/${id}`)
const login=async credentials=>{const r=await client.post('/login',credentials);return r.data}
export default {getAll,create,update,remove,login,setToken}
