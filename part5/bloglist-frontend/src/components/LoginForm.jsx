import { useState } from 'react'
import PropTypes from 'prop-types'

const LoginForm = ({ onLogin }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const submit = event => {
    event.preventDefault()
    onLogin({ username, password })
    setPassword('')
  }
  return (
    <form aria-label="login" onSubmit={submit}>
      <h2>Log in to Bloglist</h2>
      <label htmlFor="username">Username</label>
      <input id="username" name="username" autoComplete="username" value={username} onChange={({ target }) => setUsername(target.value)} />
      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" autoComplete="current-password" value={password} onChange={({ target }) => setPassword(target.value)} />
      <button type="submit">Login</button>
    </form>
  )
}
LoginForm.propTypes = { onLogin: PropTypes.func.isRequired }
export default LoginForm
