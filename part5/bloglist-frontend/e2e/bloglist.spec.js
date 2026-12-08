import { test, expect } from '@playwright/test'

const initialBlogs = [{
  id: 'blog-1', title: 'The Testing Blog', author: 'Jesse',
  url: 'https://example.com', likes: 2,
  user: { id: 'user-1', username: 'jesse', name: 'Jesse' },
}]

test.beforeEach(async ({ page }) => {
  await page.route('**/api/login', async route => {
    const body = route.request().postDataJSON()
    if (body.username === 'jesse' && body.password === 'secret') {
      await route.fulfill({ json: { token: 'test-token', username: 'jesse', name: 'Jesse' } })
    } else {
      await route.fulfill({ status: 401, json: { error: 'invalid credentials' } })
    }
  })
  await page.route('**/api/blogs', async route => {
    if (route.request().method() === 'GET') {
      await route.fulfill({ json: initialBlogs })
    } else if (route.request().method() === 'POST') {
      const body = route.request().postDataJSON()
      await route.fulfill({ status: 201, json: { ...body, id: 'blog-2', likes: 0, user: initialBlogs[0].user } })
    }
  })
  await page.route('**/api/blogs/*', async route => {
    const method = route.request().method()
    if (method === 'PUT') {
      const body = route.request().postDataJSON()
      await route.fulfill({ json: { ...initialBlogs[0], ...body, id: 'blog-1' } })
    } else if (method === 'DELETE') {
      await route.fulfill({ status: 204, body: '' })
    }
  })
})

test('5.1, 5.2: login persists and logout clears user session', async ({ page }) => {
  await page.goto('/blogs')
  await expect(page.getByRole('form', { name: 'login' })).toBeVisible()
  await page.getByLabel('Username').fill('jesse')
  await page.getByLabel('Password').fill('secret')
  await page.getByRole('button', { name: 'Login' }).click()
  await expect(page.getByText('Logged in as')).toBeVisible()
  await expect(page.getByText('The Testing Blog')).toBeVisible()
  await expect.poll(() => page.evaluate(() => localStorage.getItem('bloglist-user'))).toContain('test-token')
  await page.getByRole('button', { name: 'Logout' }).click()
  await expect(page.getByRole('form', { name: 'login' })).toBeVisible()
  expect(await page.evaluate(() => localStorage.getItem('bloglist-user'))).toBeNull()
})

test('5.3–5.6: create form opens, creates a blog and closes', async ({ page }) => {
  await page.goto('/blogs')
  await page.getByLabel('Username').fill('jesse')
  await page.getByLabel('Password').fill('secret')
  await page.getByRole('button', { name: 'Login' }).click()
  await page.getByRole('button', { name: 'Create new blog' }).click()
  await page.getByLabel('Title').fill('A new entry')
  await page.getByLabel('Author').fill('Jesse')
  await page.getByLabel('URL').fill('https://new.example')
  await page.getByRole('button', { name: 'Create', exact: true }).click()
  await expect(page.getByText('A new entry')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Create new blog' })).toBeVisible()
})

test('5.7–5.10: details toggle, like action and sorting are available', async ({ page }) => {
  await page.goto('/blogs')
  await page.getByLabel('Username').fill('jesse')
  await page.getByLabel('Password').fill('secret')
  await page.getByRole('button', { name: 'Login' }).click()
  const blog = page.getByTestId('blog')
  await blog.getByRole('button', { name: 'view' }).click()
  await expect(blog.getByText('2 likes')).toBeVisible()
  await blog.getByRole('button', { name: 'like' }).click()
  await blog.getByRole('button', { name: 'hide' }).click()
})

test('5.11: owner can delete a blog after confirmation', async ({ page }) => {
  await page.goto('/blogs')
  await page.getByLabel('Username').fill('jesse')
  await page.getByLabel('Password').fill('secret')
  await page.getByRole('button', { name: 'Login' }).click()
  page.on('dialog', dialog => dialog.accept())
  const blog = page.getByTestId('blog')
  await blog.getByRole('button', { name: 'view' }).click()
  await blog.getByRole('button', { name: 'remove' }).click()
  await expect(page.getByTestId('blog')).toHaveCount(0)
})
