import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { User, Target, BookOpen, LogOut } from 'lucide-react'

// Dashboard tailored to the provided backend controller (/career/* endpoints)
// - POST /career/recommend  -> { careers: [ { title, reason, demand } ] }
// - POST /career/skills-gap -> { career, missingSkills, learningPath }
// - GET  /career/resources?skill=XYZ -> { skill, resources: [...] }
// - GET  /career/trends -> { topJobs: [...], emergingSkills: [...] }

const API_BASE = 'http://localhost:8080/career'

export default function DashBoard() {
  const navigate = useNavigate()

  const [profile, setProfile] = useState({ educationLevel: '', interests: '' })
  const [view, setView] = useState('home') // 'home' | 'profile' | 'suggestions' | 'trends'
  const [loading, setLoading] = useState(false)
  const [careers, setCareers] = useState([])
  const [selectedCareerAnalysis, setSelectedCareerAnalysis] = useState(null)
  const [trends, setTrends] = useState(null)
  const [resources, setResources] = useState({})
  const [error, setError] = useState(null)

  // Recommend careers based on profile
  async function recommend() {
    setError(null)
    setLoading(true)
    try {
      const payload = {
        educationLevel: profile.educationLevel,
        interests: profile.interests,
      }
      const res = await axios.post(`${API_BASE}/recommend`, payload, { withCredentials: true })
      setCareers(res.data?.careers || [])
      setSelectedCareerAnalysis(null)
    } catch (err) {
      console.error(err)
      setError(err?.response?.data || err.message || 'Failed to fetch recommendations')
    } finally {
      setLoading(false)
    }
  }

  // Analyze skills gap for a career
  async function analyze(careerTitle) {
    setError(null)
    setLoading(true)
    try {
      const payload = { career: careerTitle, currentSkills: profile.interests ? profile.interests.split(/[,;]\s*/) : [] }
      const res = await axios.post(`${API_BASE}/skills-gap`, payload, { withCredentials: true })
      setSelectedCareerAnalysis(res.data || null)
    } catch (err) {
      console.error(err)
      setError(err?.response?.data || err.message || 'Failed to analyze skills gap')
    } finally {
      setLoading(false)
    }
  }

  // Fetch resources for a skill
  async function fetchResources(skill) {
    try {
      const res = await axios.get(`${API_BASE}/resources?skill=${encodeURIComponent(skill)}`)
      setResources(prev => ({ ...prev, [skill]: res.data?.resources || [] }))
    } catch (err) {
      console.error(err)
      setError(err?.response?.data || err.message || 'Failed to fetch resources')
    }
  }

  // Fetch trends
  async function fetchTrends() {
    setError(null)
    try {
      const res = await axios.get(`${API_BASE}/trends`)
      setTrends(res.data || null)
    } catch (err) {
      console.error(err)
      setError(err?.response?.data || err.message || 'Failed to fetch trends')
    }
  }

  async function handleLogout() {
    try {
      await axios.post('http://localhost:8080/career/logout', {}, { withCredentials: true })
    } catch (err) {
      console.error(err)
    }
    // clear client-side state to avoid leaking previous user's data
    setProfile({ educationLevel: '', interests: '' })
    setCareers([])
    setSelectedCareerAnalysis(null)
    setTrends(null)
    setResources({})

    // navigate to login and reload to ensure the app starts a clean session
    navigate('/login', { replace: true })
    // small timeout to let navigation happen, then reload the app so any session cookie changes are picked up
    setTimeout(() => {
      try { window.location.reload() } catch { /* ignore */ }
    }, 80)
  }

  // Fetch logged-in user profile on mount
  useEffect(() => {
    let mounted = true
    async function loadProfile() {
      try {
        const res = await axios.get('http://localhost:8080/profile', { withCredentials: true })
        if (mounted && res.data) {
          // map relevant fields into our profile state, ignore password
          setProfile({
            educationLevel: res.data.educationLevel || '',
            interests: res.data.interests || '',
            fullName: res.data.fullName || '',
            location: res.data.location || '',
            email: res.data.email || ''
          })
        }
      } catch (err) {
        console.error(err)
      }
    }

    loadProfile()
    return () => { mounted = false }
  }, [])

  // Save profile (POST /profile/update)
  async function saveProfile() {
    setError(null)
    setLoading(true)
    try {
      const payload = {
        fullName: profile.fullName,
        educationLevel: profile.educationLevel,
        location: profile.location,
        interests: profile.interests
      }
      const res = await axios.post('http://localhost:8080/profile/update', payload, { withCredentials: true })
      // server returns a message string
      // show as a careers-area message
      setError(null)
      alert(res.data || 'Profile updated')
    } catch (err) {
      console.error(err)
      setError(err?.response?.data || err.message || 'Failed to save profile')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-gray-900 to-black text-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <User size={20} className="text-white" />
            </div>
            <div>
              <div className="text-sm text-gray-300">CareerPath AI</div>
              <div className="text-xl font-semibold">Dashboard</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={handleLogout} className="px-3 py-2 rounded-md bg-red-600 hover:bg-red-500 flex items-center gap-2">
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 bg-gray-800/40 border border-white/6 rounded-2xl p-6">
            <h3 className="font-semibold mb-3">Quick Menu</h3>
            <div className="flex flex-col gap-2">
              <button onClick={() => { setView('profile') }} className="py-2 px-3 bg-gray-700 hover:bg-gray-600 rounded-md text-left">Profile</button>
              <button onClick={() => { setView('suggestions'); recommend(); }} className="py-2 px-3 bg-gray-700 hover:bg-gray-600 rounded-md text-left">Suggestions</button>
              <button onClick={() => { setView('trends'); fetchTrends(); }} className="py-2 px-3 bg-gray-700 hover:bg-gray-600 rounded-md text-left">Trends</button>
            </div>

            {view !== 'profile' && (
              <>
                <label className="text-sm text-gray-300 mt-4">Education Level</label>
                <select value={profile.educationLevel} onChange={(e) => setProfile(p => ({ ...p, educationLevel: e.target.value }))} className="mt-2 w-full bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-gray-100">
                  <option value="">Select education level</option>
                  <option>High School</option>
                  <option>Undergraduate</option>
                  <option>Postgraduate</option>
                  <option>Diploma</option>
                </select>

                <label className="text-sm text-gray-300 mt-4">Interests (comma separated)</label>
                <input value={profile.interests} onChange={(e) => setProfile(p => ({ ...p, interests: e.target.value }))} className="mt-2 w-full bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-gray-100" placeholder="e.g., web, data, ai" />

                <div className="mt-4 flex gap-2">
                  <button onClick={recommend} className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-md">Recommend Careers</button>
                  <button onClick={fetchTrends} className="py-2 px-3 bg-gray-700 hover:bg-gray-600 rounded-md">Trends</button>
                </div>
              </>
            )}

            {error && <div className="mt-4 text-sm text-red-400">{String(error)}</div>}
          </div>

          <div className="md:col-span-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-800/40 rounded-lg">
                <div className="text-sm text-gray-300">Career Suggestions</div>
                {loading && <div className="text-sm text-gray-400">Loading...</div>}
                {!loading && careers.length === 0 && <div className="text-sm text-gray-400">No suggestions yet. Use the profile panel to get recommendations.</div>}
                <ul className="mt-3 space-y-2">
                  {careers.map((c, i) => (
                    <li key={i} className="p-3 bg-gray-900/40 rounded flex items-center justify-between">
                      <div>
                        <div className="font-medium">{c.title}</div>
                        <div className="text-sm text-gray-400">{c.reason}</div>
                        <div className="text-xs text-gray-500">Demand: {c.demand}</div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <button onClick={() => analyze(c.title)} className="text-sm text-indigo-300 hover:underline">Analyze</button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-gray-800/40 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-300">Job Trends</div>
                  <button onClick={fetchTrends} className="text-sm text-indigo-300 hover:underline">Refresh</button>
                </div>

                {trends ? (
                  <div className="mt-3">
                    <div className="text-sm text-gray-400">Top Jobs</div>
                    <ul className="mt-2 list-disc list-inside text-gray-200">
                      {(trends.topJobs || []).map((t, i) => <li key={i}>{t}</li>)}
                    </ul>

                    <div className="text-sm text-gray-400 mt-3">Emerging Skills</div>
                    <ul className="mt-2 list-disc list-inside text-gray-200">
                      {(trends.emergingSkills || []).map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                  </div>
                ) : (
                  <div className="mt-3 text-sm text-gray-400">No trends loaded. Click Refresh.</div>
                )}
              </div>
            </div>

            {view === 'profile' ? (
              <div className="p-4 bg-gray-800/40 rounded-lg">
                <h3 className="text-lg font-semibold mb-2">Edit Profile</h3>
                <label className="text-sm text-gray-300">Full Name</label>
                <input value={profile.fullName || ''} onChange={(e) => setProfile(p => ({ ...p, fullName: e.target.value }))} className="mt-2 w-full bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-gray-100" />

                <label className="text-sm text-gray-300 mt-3">Email (read-only)</label>
                <input value={profile.email || ''} readOnly className="mt-2 w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-gray-400" />

                <label className="text-sm text-gray-300 mt-3">Education Level</label>
                <select value={profile.educationLevel || ''} onChange={(e) => setProfile(p => ({ ...p, educationLevel: e.target.value }))} className="mt-2 w-full bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-gray-100">
                  <option value="">Select education level</option>
                  <option>High School</option>
                  <option>Undergraduate</option>
                  <option>Postgraduate</option>
                  <option>Diploma</option>
                </select>

                <label className="text-sm text-gray-300 mt-3">Location</label>
                <input value={profile.location || ''} onChange={(e) => setProfile(p => ({ ...p, location: e.target.value }))} className="mt-2 w-full bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-gray-100" />

                <label className="text-sm text-gray-300 mt-3">Interests (comma separated)</label>
                <input value={profile.interests || ''} onChange={(e) => setProfile(p => ({ ...p, interests: e.target.value }))} className="mt-2 w-full bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-gray-100" />

                <div className="mt-4 flex gap-2">
                  <button onClick={saveProfile} className="py-2 px-4 bg-green-600 hover:bg-green-500 rounded-md">Save Profile</button>
                  <button onClick={() => setView('home')} className="py-2 px-4 bg-gray-700 hover:bg-gray-600 rounded-md">Back</button>
                </div>
              </div>
            ) : selectedCareerAnalysis && (
              <div className="p-4 bg-gray-800/40 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-300">Skills Gap Analysis</div>
                    <div className="font-semibold">{selectedCareerAnalysis.career}</div>
                  </div>
                  <div>
                    <button onClick={() => setSelectedCareerAnalysis(null)} className="text-sm text-gray-400 hover:underline">Close</button>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-3 bg-gray-900/30 rounded">
                    <div className="text-sm text-gray-400">Missing Skills</div>
                    <ul className="mt-2 list-disc list-inside text-gray-200">
                      {(selectedCareerAnalysis.missingSkills || []).map((ms, i) => (
                        <li key={i} className="flex items-center justify-between">
                          <span>{ms}</span>
                          <button onClick={() => fetchResources(ms)} className="text-xs text-indigo-300 hover:underline">Resources</button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3 bg-gray-900/30 rounded">
                    <div className="text-sm text-gray-400">Learning Path</div>
                    <ul className="mt-2 list-disc list-inside text-gray-200">
                      {(selectedCareerAnalysis.learningPath || []).map((lp, i) => <li key={i}>{lp}</li>)}
                    </ul>
                  </div>
                </div>

                {Object.keys(resources).length > 0 && (
                  <div className="mt-4 p-3 bg-gray-900/20 rounded">
                    <div className="text-sm text-gray-400">Resources</div>
                    {Object.entries(resources).map(([skill, resList]) => (
                      <div key={skill} className="mt-2">
                        <div className="text-sm text-gray-300">{skill}</div>
                        <ul className="list-disc list-inside text-gray-200 mt-1">
                          {resList.map((r, i) => <li key={i}>{r}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  )
}
