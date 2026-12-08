import { describe, test } from 'node:test'
import assert from 'node:assert/strict'
import helper from '../utils/list_helper.js'

const blogs = [
  { title: 'A', author: 'Robert C. Martin', likes: 7 },
  { title: 'B', author: 'Robert C. Martin', likes: 5 },
  { title: 'C', author: 'Edsger W. Dijkstra', likes: 12 },
  { title: 'D', author: 'Edsger W. Dijkstra', likes: 5 },
  { title: 'E', author: 'Edsger W. Dijkstra', likes: 3 },
]

describe('4.3 dummy', () => {
  test('returns one', () => assert.equal(helper.dummy([]), 1))
})

describe('4.4 totalLikes', () => {
  test('sums likes in all blog posts', () => assert.equal(helper.totalLikes(blogs), 32))
  test('returns zero for an empty list', () => assert.equal(helper.totalLikes([]), 0))
})

describe('4.5 favoriteBlog', () => {
  test('returns the blog with the most likes', () => assert.equal(helper.favoriteBlog(blogs).title, 'C'))
  test('returns undefined for an empty list', () => assert.equal(helper.favoriteBlog([]), undefined))
})

describe('4.6 mostBlogs', () => {
  test('returns author with most blog posts', () => assert.deepEqual(helper.mostBlogs(blogs), { author: 'Edsger W. Dijkstra', blogs: 3 }))
  test('returns undefined for an empty list', () => assert.equal(helper.mostBlogs([]), undefined))
})

describe('4.7 mostLikes', () => {
  test('returns author with the most total likes', () => assert.deepEqual(helper.mostLikes(blogs), { author: 'Edsger W. Dijkstra', likes: 20 }))
  test('returns undefined for an empty list', () => assert.equal(helper.mostLikes([]), undefined))
})
