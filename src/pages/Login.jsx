import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Login.css'

function Login() {
  // useState = a variable that React watches. When it changes, the page updates.
  // [value, setValue] -> setValue('new') changes it.
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // useNavigate lets us go to another page from code
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault() // stop the browser from reloading the page

    // BACKEND (later): send { email, password } to your Express login route here
    console.log('Login attempt:', email)
    alert('Login successful (demo only - no backend connected yet)')
    navigate('/')
  }

  return (
    <div className="login-page">
      <div className="form-container">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Enter your email"
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Enter your password"
          />

          <button type="submit">Login</button>
        </form>
        <p>Don't have an account? <Link to="/register">Register here</Link></p>
      </div>
    </div>
  )
}

export default Login
