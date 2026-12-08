const dummy = _blogs => 1
const totalLikes = blogs => blogs.reduce((sum,blog)=>sum+blog.likes,0)
const favoriteBlog = blogs => blogs.length===0?undefined:blogs.reduce((best,blog)=>blog.likes>best.likes?blog:best)
const mostBlogs = blogs => {
 const counts=blogs.reduce((acc,blog)=>({...acc,[blog.author||'Unknown']:(acc[blog.author||'Unknown']||0)+1}),{})
 const [author,count]=Object.entries(counts).sort((a,b)=>b[1]-a[1])[0]||[]
 return author?{author,blogs:count}:undefined
}
const mostLikes = blogs => {
 const totals=blogs.reduce((acc,blog)=>({...acc,[blog.author||'Unknown']:(acc[blog.author||'Unknown']||0)+blog.likes}),{})
 const [author,likes]=Object.entries(totals).sort((a,b)=>b[1]-a[1])[0]||[]
 return author?{author,likes}:undefined
}
export default {dummy,totalLikes,favoriteBlog,mostBlogs,mostLikes}
