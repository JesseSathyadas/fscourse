import {test} from 'node:test'
import assert from 'node:assert/strict'
import helper from '../utils/list_helper.js'
const blogs=[
 {title:'A',author:'Robert C. Martin',likes:7},
 {title:'B',author:'Robert C. Martin',likes:5},
 {title:'C',author:'Edsger W. Dijkstra',likes:12},
 {title:'D',author:'Edsger W. Dijkstra',likes:5},
 {title:'E',author:'Edsger W. Dijkstra',likes:3},
]
test('dummy returns one',()=>assert.equal(helper.dummy([]),1))
test('totalLikes sums likes',()=>assert.equal(helper.totalLikes(blogs),32))
test('favoriteBlog returns the most liked blog',()=>assert.equal(helper.favoriteBlog(blogs).title,'C'))
test('mostBlogs returns the most prolific author',()=>assert.deepEqual(helper.mostBlogs(blogs),{author:'Edsger W. Dijkstra',blogs:3}))
test('mostLikes returns author with highest total likes',()=>assert.deepEqual(helper.mostLikes(blogs),{author:'Edsger W. Dijkstra',likes:20}))
test('empty arrays are handled',()=>{assert.equal(helper.favoriteBlog([]),undefined);assert.equal(helper.mostBlogs([]),undefined);assert.equal(helper.mostLikes([]),undefined)})
