import { test, expect } from '@playwright/test'

const blogs = [
  { id: 'blog-1', title: 'Low likes article', author: 'Jesse', url: 'https://low.example', likes: 2, user: { id: 'u1', username: 'jesse', name: 'Jesse' } },
  { id: 'blog-2', title: 'Popular article', author: 'Ada', url: 'https://popular.example', likes: 12, user: { id: 'u1', username: 'jesse', name: 'Jesse' } },
]

const loginAs = async (page, username = 'jesse', password = 'secret') => {
  await page.goto('/login')
  await page.getByLabel('Username').fill(username)
  await page.getByLabel('Password').fill(password)
  await page.getByRole('button', { name: 'Login' }).click()
}

test.beforeEach(async ({ page }) => {
  await page.route('**/api/login', async route => {
    const body = route.request().postDataJSON()
    if (body.password === 'secret' && ['jesse', 'other'].includes(body.username)) {
      await route.fulfill({ json: { token: `token-${body.username}`, username: body.username, name: body.username === 'jesse' ? 'Jesse' : 'Other User' } })
    } else {
      await route.fulfill({ status: 401, json: { error: 'invalid credentials' } })
    }
  })
  await page.route('**/api/blogs', async route => {
    if (route.request().method() === 'GET') {
      await route.fulfill({ json: blogs })
    } else if (route.request().method() === 'POST') {
      const body = route.request().postDataJSON()
      await route.fulfill({ status: 201, json: { ...body, id: 'blog-3', likes: 0, user: blogs[0].user } })
    }
  })
  await page.route('**/api/blogs/*', async route => {
    const method = route.request().method()
    const id = route.request().url().split('/').pop()
    const blog = blogs.find(item => item.id === id) || blogs[0]
    if (method === 'PUT') {
      const body = route.request().postDataJSON()
      await route.fulfill({ json: { ...blog, likes: body.likes } })
    } else if (method === 'DELETE') {
      await route.fulfill({ status: 204, body: '' })
    }
  })
})

test('5.17: login form is available at the login route', async ({ page }) => {
  await page.goto('/login')
  await expect(page.getByRole('form', { name: 'login' })).toBeVisible()
})

test('5.18: login succeeds with correct credentials', async ({ page }) => {
  await loginAs(page)
  await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Create blog' })).toBeVisible()
})

test('5.18: login fails with incorrect credentials', async ({ page }) => {
  await loginAs(page, 'jesse', 'wrong')
  await expect(page.getByRole('alert')).toContainText('Invalid username or password')
  await expect(page.getByRole('form', { name: 'login' })).toBeVisible()
})

test('5.19: a logged-in user can create a blog', async ({ page }) => {
  await loginAs(page)
  await page.getByRole('link', { name: 'Create blog' }).click()
  await page.getByLabel('Title').fill('Created by Playwright')
  await page.getByLabel('Author').fill('Jesse')
  await page.getByLabel('URL').fill('https://created.example')
  await page.getByRole('button', { name: 'Create', exact: true }).click()
  await expect(page.getByRole('link', { name: 'Created by Playwright' })).toBeVisible()
})

test('5.20: a logged-in user can like a blog', async ({ page }) => {
  await loginAs(page)
  await page.getByRole('link', { name: 'Popular article' }).click()
  await expect(page.getByText('12 likes')).toBeVisible()
  await page.getByRole('button', { name: 'like' }).click()
  await expect(page.getByText('13 likes')).toBeVisible()
})

test('5.21: the blog creator can delete a blog', async ({ page }) => {
  await loginAs(page)
  await page.getByRole('link', { name: 'Low likes article' }).click()
  page.on('dialog', dialog => dialog.accept())
  await page.getByRole('button', { name: 'remove' }).click()
  await expect(page).toHaveURL('/')
})

test('5.22: only the creator sees the delete button', async ({ page }) => {
  await loginAs(page, 'other')
  await page.getByRole('link', { name: 'Low likes article' }).click()
  await expect(page.getByRole('button', { name: 'like' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'remove' })).toHaveCount(0)
})

test('5.23: blogs are sorted by likes, highest first', async ({ page }) => {
  await page.goto('/')
  const titles = await page.locator('[data-testid="blog"] a').allTextContents()
  expect(titles).toEqual(['Popular article', 'Low likes article'])
})

test('5.28: unauthenticated visitors can see blog details but cannot like or delete', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Popular article' }).click()
  await expect(page.getByText('12 likes')).toBeVisible()
  await expect(page.getByRole('button', { name: 'like' })).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'remove' })).toHaveCount(0)
})
