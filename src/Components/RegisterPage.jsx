import React, { useState } from 'react'
import '../assets/Styles/landingpage.css'
import { useNavigate, Link } from 'react-router-dom'

const RegisterPage = () => {
    const [form, setForm] = useState({ name: '', email: '', password: '' })
    const navigate = useNavigate()

    const handleInput = (e) => {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        const response = await fetch('http://localhost:8080/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
        })

        const data = await response.json()
        if (response.ok) {
            alert(data.message || 'Registration successful. Please log in.')
            navigate('/')
        } else {
            alert(data.message || 'Registration failed.')
        }
    }

    return (
        <div className="landingpage">
            <div className="bgImage">
                <div className="container">
                    <div className="left">
                        <h1>Create Your Account</h1>
                        <div className="formbox">
                            <form onSubmit={handleSubmit}>
                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    name="name"
                                    onChange={handleInput}
                                    value={form.name}
                                />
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
                                <button type="submit">Register</button>
                                 <p style={{color: 'white', marginBottom: '20px'}}>
                                Already have an account? <Link to="/">Login here</Link>
                            </p>
                            </form>
                           
                        </div>
                    </div>
                    <div className="right"></div>
                </div>
            </div>
        </div>
    )
}

export default RegisterPage
