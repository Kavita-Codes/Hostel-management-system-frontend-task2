import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    login(form.email)
    navigate('/')
  }

  return (
    <div className="min-h-screen grid place-items-center bg-white text-black p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-xl border border-black/10 p-6"
      >
        <div className="text-center mb-6">
          <h1 className="text-xl font-bold">
            Create Account on Mera<span className="text-violet-600">Hostel</span>
          </h1>
        </div>

        <label className="text-sm font-medium">Full Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full mt-1 mb-4 px-3 py-2 rounded-lg bg-transparent border border-black/10 outline-none focus:border-violet-600"
          required
        />

        <label className="text-sm font-medium">Email</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          className="w-full mt-1 mb-4 px-3 py-2 rounded-lg bg-transparent border border-black/10 outline-none focus:border-violet-600"
          required
        />

        <label className="text-sm font-medium">Password</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          className="w-full mt-1 mb-5 px-3 py-2 rounded-lg bg-transparent border border-black/10 outline-none focus:border-violet-600"
          required
        />

        <button
          type="submit"
          className="w-full py-2.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-medium"
        >
          Register
        </button>

        <p className="text-sm text-center mt-4 text-black/60">
          Already have account?{' '}
          <Link to="/login" className="text-violet-600 font-medium">
            Login
          </Link>
        </p>
      </form>
    </div>
  )
}
