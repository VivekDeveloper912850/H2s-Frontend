import React from 'react'
import { Link } from 'react-router-dom'

// Note: This component assumes Tailwind CSS is configured in the project
// and that dark mode classes are enabled. Place this component in your
// routing or import it into App.jsx / main.jsx.

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-gray-900 to-black text-gray-100">
      {/* Navbar (fixed) */}
      <header className="fixed inset-x-0 top-0 z-30 backdrop-blur bg-black/40 border-b border-white/6">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-2xl font-semibold text-white">CareerPath AI</div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-gray-300">
          <a href="#home" className="hover:text-white">Home</a>
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#how" className="hover:text-white">How It Works</a>
          <a href="#about" className="hover:text-white">About Us</a>
          
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/login" className="hidden sm:inline-block px-4 py-2 border border-gray-700 rounded text-gray-200 hover:bg-gray-800">Login</Link>
          <Link to="/register" className="inline-block px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded font-medium text-white">Register</Link>
        </div>
        </div>
      </header>

      {/* Padding so content doesn't sit under fixed navbar */}
      <div className="pt-24">

  {/* Hero */}
  <section id="home" className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">Personalized Career & Skills Advisor for Indian Students</h1>
          <p className="text-gray-300 max-w-xl">Confused about your career? Our AI-powered advisor helps you discover the right path, map skills, and prepare for the future job market.</p>

          <div className="flex items-center gap-4">
            <Link to="/register" className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-md text-white font-semibold">Get Started</Link>
            <a href="#features" className="px-6 py-3 border border-gray-700 rounded-md text-gray-200 hover:bg-gray-800">Learn More</a>
          </div>

          <div className="mt-6 flex gap-4">
            <div className="bg-gradient-to-r from-indigo-700 to-pink-600 px-4 py-3 rounded-lg shadow-lg">
              <p className="text-sm font-medium">Students helped</p>
              <p className="text-2xl font-bold">12,450+</p>
            </div>
            <div className="bg-gray-800 px-4 py-3 rounded-lg shadow">
              <p className="text-sm text-gray-400">Avg. skill match</p>
              <p className="text-2xl font-bold">87%</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          {/* Illustration placeholder */}
          <div className="w-full max-w-md bg-gradient-to-br from-gray-800 to-slate-900 rounded-2xl p-6 ring-1 ring-white/5 shadow-xl">
            <div className="h-64 bg-[url('https://images.unsplash.com/photo-1529101091764-c3526daf38fe?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&s=5f0b9d2a4c2a8b7d8d6a9d3c5bd4c1a2')] bg-center bg-cover rounded-lg opacity-95"></div>
            <p className="mt-4 text-gray-300">An AI-driven roadmap tailored to your profile — skills, courses, and career tracks in one place.</p>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold">The Problem We Solve</h2>
          <p className="mt-3 text-gray-300 max-w-2xl mx-auto">Indian students face too many career choices, outdated guidance, and lack of clarity. Traditional counseling cannot keep up with rapidly changing job roles. Our tool provides personalized, up-to-date, AI-powered guidance.</p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-2xl">❌</div>
            <h3 className="mt-3 font-semibold">Too many confusing career options</h3>
            <p className="mt-2 text-gray-400">Students struggle to pick from a vast number of possibilities without clear guidance.</p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-2xl">❌</div>
            <h3 className="mt-3 font-semibold">Generic, outdated counseling</h3>
            <p className="mt-2 text-gray-400">Traditional counselors can't always provide up-to-date, personalized plans.</p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-2xl">❌</div>
            <h3 className="mt-3 font-semibold">Mismatch of skills & job market needs</h3>
            <p className="mt-2 text-gray-400">Many graduates lack the precise skills employers demand today.</p>
          </div>
        </div>
      </section>

      {/* Solution / Features */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-12 bg-gradient-to-b from-transparent to-black">
        <div className="text-center">
          <h2 className="text-3xl font-bold">Our Solution</h2>
          <p className="mt-3 text-gray-300 max-w-2xl mx-auto">We combine AI, real-time labor market data, and personalized profiling to help students pick and prepare for the right careers.</p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gradient-to-tr from-slate-800 to-slate-900 p-6 rounded-lg shadow">
            <div className="text-3xl">🎯</div>
            <h3 className="mt-3 font-semibold">Personalized Career Mapping</h3>
            <p className="mt-2 text-gray-400">Get AI-powered career suggestions based on your profile.</p>
          </div>

          <div className="bg-gradient-to-tr from-slate-800 to-slate-900 p-6 rounded-lg shadow">
            <div className="text-3xl">📚</div>
            <h3 className="mt-3 font-semibold">Skill Recommendations</h3>
            <p className="mt-2 text-gray-400">Learn the exact skills needed for your career path.</p>
          </div>

          <div className="bg-gradient-to-tr from-slate-800 to-slate-900 p-6 rounded-lg shadow">
            <div className="text-3xl">📊</div>
            <h3 className="mt-3 font-semibold">Future-Ready Insights</h3>
            <p className="mt-2 text-gray-400">Stay updated with evolving job roles.</p>
          </div>

          <div className="bg-gradient-to-tr from-slate-800 to-slate-900 p-6 rounded-lg shadow">
            <div className="text-3xl">⚡</div>
            <h3 className="mt-3 font-semibold">Simple & Fast</h3>
            <p className="mt-2 text-gray-400">Easy-to-use dashboard for quick access.</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold">How It Works</h2>
          <p className="mt-3 text-gray-300 max-w-2xl mx-auto">Follow four simple steps to find your path and the skills you need.</p>
        </div>

        <div className="mt-10">
          <ol className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <li className="flex-1 bg-gray-800 p-6 rounded-lg">
              <div className="text-indigo-400 font-bold">Step 1</div>
              <h4 className="mt-2 font-semibold">Create your profile</h4>
              <p className="mt-2 text-gray-400">Tell us about your education, interests, and goals.</p>
            </li>

            <li className="flex-1 bg-gray-800 p-6 rounded-lg">
              <div className="text-indigo-400 font-bold">Step 2</div>
              <h4 className="mt-2 font-semibold">AI analyzes your profile</h4>
              <p className="mt-2 text-gray-400">We analyze education, interests & goals to build matches.</p>
            </li>

            <li className="flex-1 bg-gray-800 p-6 rounded-lg">
              <div className="text-indigo-400 font-bold">Step 3</div>
              <h4 className="mt-2 font-semibold">Get career paths & skills</h4>
              <p className="mt-2 text-gray-400">Receive tailored career tracks and skill recommendations.</p>
            </li>

            <li className="flex-1 bg-gray-800 p-6 rounded-lg">
              <div className="text-indigo-400 font-bold">Step 4</div>
              <h4 className="mt-2 font-semibold">Prepare for your dream job</h4>
              <p className="mt-2 text-gray-400">Use curated resources and practice to land your role.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-r from-indigo-700 to-pink-600 rounded-lg p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold">Take control of your future today!</h3>
            <p className="text-gray-100 mt-2">Create your free account and get a personalized career roadmap.</p>
          </div>
          <div>
            <Link to="/register" className="px-6 py-3 bg-white text-indigo-700 font-semibold rounded">Sign Up Now</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="text-white font-semibold">CareerPath AI</div>
            <nav className="flex gap-4 text-gray-400">
              <a href="#home" className="hover:text-white">Home</a>
              <a href="#about" className="hover:text-white">About</a>
              <a href="#contact" className="hover:text-white">Contact</a>
            </nav>
          </div>

          <div className="flex items-center gap-4 text-gray-400">
            <a href="#" aria-label="twitter" className="hover:text-white">Twitter</a>
            <a href="#" aria-label="linkedin" className="hover:text-white">LinkedIn</a>
            <a href="#" aria-label="instagram" className="hover:text-white">Instagram</a>
          </div>

          <div className="text-gray-500 text-sm">© 2025 CareerPath AI</div>
        </div>
      </footer>
    </div>
    </div>
  )
}
