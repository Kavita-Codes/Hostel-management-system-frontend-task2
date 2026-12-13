import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('admin@merahostel.com')
  const [password, setPassword] = useState('admin123')

  const handleSubmit = (e) => {
    e.preventDefault()
    login(email)
    navigate('/')
  }

  return (
    <div className="min-h-screen grid place-items-center bg-white text-black p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-xl border border-black/10 p-6"
      >
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold">
            Mera<span className="text-violet-600">Hostel</span>
          </h1>
          <p className="text-sm text-black/60">Login to your account</p>
        </div>

        <label className="text-sm font-medium">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mt-1 mb-4 px-3 py-2 rounded-lg bg-transparent border border-black/10 outline-none focus:border-violet-600"
          required
        />

        <label className="text-sm font-medium">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mt-1 mb-5 px-3 py-2 rounded-lg bg-transparent border border-black/10 outline-none focus:border-violet-600"
          required
        />

        <button
          type="submit"
          className="w-full py-2.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-medium"
        >
          Login
        </button>

        <p className="text-sm text-center mt-4 text-black/60">
          New here?{' '}
          <Link to="/register" className="text-violet-600 font-medium">
            Create account
          </Link>
        </p>
      </form>
    </div>
  )
}
