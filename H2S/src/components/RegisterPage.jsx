import React, { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'

export default function RegisterPage() {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [educationLevel, setEducationLevel] = useState('')
  const [location, setLocation] = useState('')
  const [interests, setInterests] = useState('')

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [message, setMessage] = useState(null)

  const validate = () => {
    if (!fullName.trim()) return 'Full Name is required'
    if (!email.trim()) return 'Email is required'
    // basic email pattern
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRe.test(email)) return 'Enter a valid email'
    if (!password || password.length < 6) return 'Password must be at least 6 characters'
    if (!educationLevel) return 'Education Level is required'
    if (!location.trim()) return 'Location is required'
    if (!interests.trim()) return 'Interests are required'
    return null
  }

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    setMessage(null)

    const v = validate()
    if (v) {
      setError(v)
      return
    }

    setLoading(true)
    try {
      const payload = { fullName, email, password, educationLevel, location, interests }
      const res = await axios.post('http://localhost:8080/register', payload)
  const successText = res.data || 'Registration successful!'
  setMessage(successText)
  setError(null)
  // Redirect to login with a friendly message
  navigate('/login', { state: { message: successText } })
    } catch (err) {
      const msg = err?.response?.data || err.message || 'Registration failed. Please try again.'
      setError(typeof msg === 'string' ? msg : 'Registration failed. Please try again.')
      setMessage(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-gray-900 to-black flex items-center justify-center px-4">
      <div className="max-w-2xl w-full bg-gray-900/60 border border-white/5 rounded-2xl p-8 shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-2xl font-bold text-white">Create your account</h2>
            <p className="text-sm text-gray-400 mt-2">Join CareerPath AI and get personalized career maps and skill recommendations.</p>

            <div className="mt-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-300">Full Name</label>
                <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="mt-2 w-full bg-gray-800 border border-gray-700 text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Your full name" />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-300">Email</label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="mt-2 w-full bg-gray-800 border border-gray-700 text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="you@example.com" />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-300">Password</label>
                <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="mt-2 w-full bg-gray-800 border border-gray-700 text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Choose a password (min 6 chars)" />
              </div>
            </div>
          </div>

          <div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-300">Education Level</label>
                <select value={educationLevel} onChange={(e) => setEducationLevel(e.target.value)} className="mt-2 w-full bg-gray-800 border border-gray-700 text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option value="">Select education level</option>
                  <option value="High School">High School</option>
                  <option value="Undergraduate">Undergraduate</option>
                  <option value="Postgraduate">Postgraduate</option>
                  <option value="Diploma">Diploma</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-300">Location</label>
                <input value={location} onChange={(e) => setLocation(e.target.value)} className="mt-2 w-full bg-gray-800 border border-gray-700 text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="City, State" />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-300">Interests</label>
                <input value={interests} onChange={(e) => setInterests(e.target.value)} className="mt-2 w-full bg-gray-800 border border-gray-700 text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="e.g., AI, Web Development, Design" />
              </div>
            </div>
          </div>
        </div>

        {error && (
          <div className="mt-6 text-sm text-red-400 bg-red-900/20 border border-red-800 p-3 rounded">{error}</div>
        )}

        {message && (
          <div className="mt-6 text-sm text-green-300 bg-green-900/20 border border-green-800 p-3 rounded">{message}</div>
        )}

        <div className="mt-6 flex items-center justify-between gap-4">
          <button onClick={submit} disabled={loading} className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-md font-semibold text-white disabled:opacity-60">{loading ? 'Creating account...' : 'Create account'}</button>
          <Link to="/login" className="text-sm text-gray-300 hover:underline">Already have an account? Sign in</Link>
        </div>

        <div className="mt-4 text-xs text-gray-500">By creating an account you agree to our Terms & Conditions and Privacy Policy.</div>
      </div>
    </div>
  )
}
