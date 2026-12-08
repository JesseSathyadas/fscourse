'use server'
import {revalidatePath} from 'next/cache'
import {redirect} from 'next/navigation'
import {addBlog,likeBlog} from '../services/blogs.js'
export async function createBlog(formData:FormData){
 const title=String(formData.get('title')||'').trim()
 const author=String(formData.get('author')||'').trim()
 const url=String(formData.get('url')||'').trim()
 if(!title||!url)throw new Error('Title and URL are required')
 try{new URL(url)}catch{throw new Error('A valid URL is required')}
 addBlog({title,author,url})
 revalidatePath('/blogs')
 redirect('/blogs')
}
export async function incrementLikes(formData:FormData){
 const id=Number(formData.get('id'))
 if(!Number.isInteger(id)||id<1)throw new Error('Invalid blog id')
 likeBlog(id)
 revalidatePath('/blogs')
 revalidatePath(`/blogs/${id}`)
}
