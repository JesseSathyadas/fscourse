import {createBlog} from '../../actions/blogs'
export default function NewBlog(){return <main><h1>New blog</h1><form action={createBlog} className="panel"><label>Title<input name="title" required minLength={1}/></label><label>Author<input name="author"/></label><label>URL<input name="url" type="url" required/></label><button type="submit">Create blog</button></form></main>}
