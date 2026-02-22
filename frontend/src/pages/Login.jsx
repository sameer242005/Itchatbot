import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

function Login() {
  const [form, setForm] = useState({ email: '', password: '', role: 'user' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    setTimeout(() => {
      if (form.role === 'admin') {
        navigate('/pages/AdminDashboard')
      } else {
        navigate('/pages/UserDashboard')
      }
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-slate-100 flex flex-col items-center justify-center px-4">

      <div className="mb-10 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
        <span className="text-slate-500 text-sm font-medium tracking-wide">IT Ticketing Portal</span>
      </div>

      <div className="w-full max-w-[380px] bg-white rounded-2xl shadow-xl shadow-slate-200 border border-slate-100 p-8">
        <h1 className="text-slate-800 text-2xl font-semibold mb-1">Sign in</h1>
        <p className="text-slate-400 text-sm mb-7">Enter your credentials to continue</p>

        {error && (
          <div className="mb-5 text-sm text-red-500 bg-red-50 border border-red-100 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Role Toggle */}
          <div className="flex gap-2 p-1 bg-slate-100 rounded-lg">
            {['user', 'admin'].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setForm({ ...form, role: r })}
                className={`flex-1 py-2 rounded-md text-sm font-medium transition capitalize
                  ${form.role === r ? 'bg-white text-slate-700 shadow-sm' : 'text-slate-400'}`}
              >
                {r === 'user' ? '👤 User' : '🛡️ Admin'}
              </button>
            ))}
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-600">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="name@company.com"
              className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-lg px-4 py-3 placeholder-slate-300 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium text-slate-600">Password</label>
              <a href="#" className="text-xs text-slate-400 hover:text-slate-600 transition">Forgot it?</a>
            </div>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="••••••••"
              className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-lg px-4 py-3 placeholder-slate-300 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-sm font-medium rounded-lg px-4 py-3 transition active:scale-95 mt-1"
          >
            {loading ? 'Signing in...' : 'Continue'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          No account?{' '}
          <Link to="/register" className="text-blue-500 hover:text-blue-600 font-medium transition">
            Register
          </Link>
        </p>
      </div>

      
    </div>
  )
}

export default Login