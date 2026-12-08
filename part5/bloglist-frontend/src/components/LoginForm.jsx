import { useState } from 'react'
import PropTypes from 'prop-types'
import styled from 'styled-components'

const Form = styled.form`
  display: grid; gap: .7rem; max-width: 440px; padding: 1.5rem;
  background: white; border: 1px solid #dfe5ef; border-radius: 12px;
  box-shadow: 0 8px 28px #14213d12;
  label { font-weight: 650; color: #26334b; }
  input { width: 100%; padding: .7rem; border: 1px solid #cbd5e1; border-radius: 7px; }
  button { margin-top: .4rem; padding: .7rem 1rem; color: white; background: #2457d6; border: 0; border-radius: 7px; cursor: pointer; }
`

const LoginForm = ({ onLogin }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const submit = event => {
    event.preventDefault()
    onLogin({ username, password })
    setPassword('')
  }
  return (
    <Form aria-label="login" onSubmit={submit}>
      <h2>Log in to Bloglist</h2>
      <label htmlFor="username">Username</label>
      <input id="username" name="username" autoComplete="username" value={username} onChange={({ target }) => setUsername(target.value)} />
      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" autoComplete="current-password" value={password} onChange={({ target }) => setPassword(target.value)} />
      <button type="submit">Login</button>
    </Form>
  )
}
LoginForm.propTypes = { onLogin: PropTypes.func.isRequired }
export default LoginForm
