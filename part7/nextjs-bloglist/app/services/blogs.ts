export type Blog={id:number;title:string;author:string;url:string;likes:number}
let blogs:Blog[]=[
 {id:1,title:'The Pragmatic Programmer',author:'Andrew Hunt',url:'https://pragprog.com/',likes:8},
 {id:2,title:'Learning Next.js Server Components',author:'Jesse',url:'https://nextjs.org/docs',likes:12},
 {id:3,title:'Clean Code',author:'Robert C. Martin',url:'https://www.oreilly.com/library/view/clean-code/9780136083238/',likes:5},
]
let nextId=4
export const getBlogs=()=>blogs.map(blog=>({...blog}))
export const getBlog=(id:number)=>blogs.find(blog=>blog.id===id)
export const addBlog=(input:Omit<Blog,'id'|'likes'>)=>{
 const blog={...input,id:nextId++,likes:0};blogs=[...blogs,blog];return blog
}
export const likeBlog=(id:number)=>{
 const blog=blogs.find(item=>item.id===id)
 if(!blog)return false
 blogs=blogs.map(item=>item.id===id?{...item,likes:item.likes+1}:item)
 return true
}
