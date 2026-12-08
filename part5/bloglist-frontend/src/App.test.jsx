import {describe,it,expect,vi} from 'vitest'
import {render,screen} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
describe('Blog component',()=>{
 const blog={id:'1',title:'Testing React',author:'Jesse',url:'https://example.com',likes:5,user:{username:'jesse',name:'Jesse'}}
 it('renders title and author but hides details by default',()=>{render(<Blog blog={blog} onLike={()=>{}} onRemove={()=>{}} currentUser={{username:'jesse'}}/>);expect(screen.getByText(/Testing React/)).toBeInTheDocument();expect(screen.queryByText('5 likes')).not.toBeInTheDocument()})
 it('shows details when view is clicked',async()=>{const user=userEvent.setup();render(<Blog blog={blog} onLike={()=>{}} onRemove={()=>{}} currentUser={{username:'jesse'}}/>);await user.click(screen.getByText('view'));expect(screen.getByText('5 likes')).toBeInTheDocument();expect(screen.getByText('https://example.com')).toBeInTheDocument()})
 it('calls like handler when like is clicked',async()=>{const user=userEvent.setup(),like=vi.fn();render(<Blog blog={blog} onLike={like} onRemove={()=>{}} currentUser={{username:'jesse'}}/>);await user.click(screen.getByText('view'));await user.click(screen.getByText('like'));expect(like).toHaveBeenCalledWith(blog)})
})
describe('BlogForm',()=>it('submits title, author and url',async()=>{const user=userEvent.setup(),create=vi.fn().mockResolvedValue();render(<BlogForm onCreate={create}/>);await user.type(screen.getByLabelText('Title'),'A blog');await user.type(screen.getByLabelText('Author'),'Jesse');await user.type(screen.getByLabelText('URL'),'https://example.com');await user.click(screen.getByText('Create'));expect(create).toHaveBeenCalledWith({title:'A blog',author:'Jesse',url:'https://example.com'})}))
