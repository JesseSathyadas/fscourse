import {test,beforeEach} from 'node:test'
import assert from 'node:assert/strict'
import {getBlogs,getBlog,addBlog,likeBlog} from '../app/services/blogs.js'
test('returns a list of seeded blogs',()=>{assert.ok(getBlogs().length>=3)})
test('creates a blog with zero likes',()=>{const b=addBlog({title:'Test',author:'Author',url:'https://example.com'});assert.equal(b.likes,0);assert.ok(getBlog(b.id))})
test('increments likes for an existing blog',()=>{const b=addBlog({title:'Like test',author:'Author',url:'https://example.com'});assert.equal(likeBlog(b.id),true);assert.equal(getBlog(b.id).likes,1)})
test('returns false for missing blog id',()=>{assert.equal(likeBlog(999999),false)})
