import { LayoutDashboard, Ticket, Settings, LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const adminNav = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'settings', icon: Settings, label: 'Settings' },
]

const userNav = [
  { id: 'tickets', icon: Ticket, label: 'My Tickets' },
  { id: 'settings', icon: Settings, label: 'Settings' },
]

function Sidebar({ activePage, setActivePage, role = 'user' }) {
  const navigate = useNavigate()
  const navItems = role === 'admin' ? adminNav : userNav

  return (
    <div className="w-[220px] bg-white border-r border-slate-200 flex flex-col py-6 px-4">

      {/* Logo */}
      <div className="flex items-center gap-2.5 px-2 mb-8">
        <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
          <Ticket className="w-4 h-4 text-white" />
        </div>
        <span className="text-slate-800 font-semibold text-sm">IT Ticketing</span>
      </div>

      {/* Role Badge */}
      <div className="px-2 mb-5">
        <span style={{
          display:'inline-block',
          padding:'3px 10px',
          borderRadius:'999px',
          fontSize:'11px',
          fontWeight:'500',
          background: role === 'admin' ? '#eff6ff' : '#f0fdf4',
          color: role === 'admin' ? '#2563eb' : '#16a34a',
          border: role === 'admin' ? '1px solid #dbeafe' : '1px solid #dcfce7',
        }}>
          {role === 'admin' ? '🛡️ Admin' : '👤 User'}
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1">
        {navItems.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setActivePage(id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition
              ${activePage === id
                ? 'bg-blue-50 text-blue-600 font-medium'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
              }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </nav>

      {/* Logout */}
      <button
        onClick={() => navigate('/login')}
        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-red-500 hover:bg-red-50 transition"
      >
        <LogOut className="w-4 h-4" />
        Logout
      </button>

    </div>
  )
}

export default Sidebar