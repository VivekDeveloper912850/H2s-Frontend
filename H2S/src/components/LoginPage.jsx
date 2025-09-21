import React, { useState } from 'react'
import axios from 'axios'
import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)
  const [error, setError] = useState(null)

  // show message passed via navigation state (e.g., after successful registration)
  const location = useLocation()
  React.useEffect(() => {
    const msg = location?.state?.message
    if (msg) setMessage(msg)
  }, [location])

  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setMessage(null)
    setError(null)

    if (!email || !password) {
      setError('Please enter both email and password.')
      return
    }

    setLoading(true)
    try {
  const res = await axios.post('http://localhost:8080/login', { email, password }, { withCredentials: true })
      // expecting a simple success string from the API
  const successText = res.data || 'Login successful!'
  setMessage(successText)
  setError(null)
  // Redirect to dashboard
  navigate('/dashboard')
    } catch (err) {
      // show a user-friendly error
      const msg = err?.response?.data || err.message || 'Invalid email or password!'
      setError(typeof msg === 'string' ? msg : 'Invalid email or password!')
      setMessage(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-gray-900 to-black flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-gray-900/60 border border-white/5 rounded-2xl p-8 shadow-lg">
        <h2 className="text-2xl font-bold text-white text-center">Welcome back</h2>
        <p className="text-sm text-gray-400 text-center mt-2">Sign in to access your personalized career roadmap</p>

        <form className="mt-6 space-y-4" onSubmit={submit}>
          <div>
            <label className="text-sm font-medium text-gray-300">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full bg-gray-800 border border-gray-700 text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-300">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full bg-gray-800 border border-gray-700 text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Your password"
              required
            />
          </div>

          {error && (
            <div className="text-sm text-red-400 bg-red-900/20 border border-red-800 p-3 rounded">
              {error}
            </div>
          )}

          {message && (
            <div className="text-sm text-green-300 bg-green-900/20 border border-green-800 p-3 rounded">
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-md font-semibold text-white disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <div className="mt-6 text-center text-gray-400 text-sm">
          Don't have an account? <Link to="/register" className="text-indigo-400 hover:underline">Register</Link>
        </div>

        <div className="mt-4 text-xs text-gray-500 text-center">Tip: Use your registered email and password. If credentials are invalid you'll see an error message above.</div>
      </div>
    </div>
  )
}
