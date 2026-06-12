import React, { useState } from 'react'
import '../assets/Styles/landingpage.css'
import { useNavigate, Link } from 'react-router-dom'

const LandingPage = () => {
  const [form, setForm] = useState({ email: '', password: '' })
  const navigate = useNavigate()

  const handleInput = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const response = await fetch('http://localhost:8080/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    const data = await response.json()
    if (response.ok) {
      navigate('/adminportal')
    } else {
      alert(data.message || 'Invalid email or password.')
    }
  }

  return (
    <>
      <div className="landingpage">
        <div className="bgImage">
          <div className="container">
            <div className="left">
              <h1>Welcome to the Online Shopping</h1>
              <div className="formbox">
                <form onSubmit={handleSubmit}>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    name="email"
                    onChange={handleInput}
                    value={form.email}
                  />
                  <input
                    type="password"
                    placeholder="Enter your password"
                    name="password"
                    onChange={handleInput}
                    value={form.password}
                  />
                  <button type="submit">Login</button>

                   <p style={{color: 'white', marginBottom: '20px'}}>
                  Don't have an account? <Link to="/register">Register here</Link>
                </p>

                </form>
                
              </div>
            </div>
            <div className="right"></div>
          </div>
        </div>
      </div>
    </>
  )
}

export default LandingPage
