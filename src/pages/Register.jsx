import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Register.css'

function Register() {
  // One state object holds all the form fields
  const [formData, setFormData] = useState({
    role: 'Donor', // default selection
    name: '',
    email: '',
    password: '',
    phone: '',
    city: '',
  })

  const navigate = useNavigate()

  // Runs on every keystroke. Each input has a "name" (name, email, ...),
  // so one function can update any field.
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleRegister = (e) => {
    e.preventDefault()

    // BACKEND (later): send formData to your Express register route here
    console.log('Register attempt:', {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      city: formData.city,
      role: formData.role,
    })
    alert('Registration successful (demo only - no backend connected yet)')
    navigate('/login')
  }

  return (
    <div className="register-page">
      <div className="form-container">
        <h2>Register</h2>
        <form onSubmit={handleRegister}>
          <label>Register as</label>
          <select name="role" value={formData.role} onChange={handleChange}>
            <option value="Donor">Donor</option>
            <option value="NGO">NGO</option>
          </select>

          <label>Full Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Enter your name" />

          <label>Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="Enter your email" />

          <label>Password</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} required placeholder="Create a password" />

          <label>Phone</label>
          <input type="text" name="phone" value={formData.phone} onChange={handleChange} required placeholder="Enter phone number" />

          <label>City</label>
          <input type="text" name="city" value={formData.city} onChange={handleChange} required placeholder="Enter your city" />

          <button type="submit">Register</button>
        </form>
        <p>Already have an account? <Link to="/login">Login here</Link></p>
      </div>
    </div>
  )
}

export default Register
