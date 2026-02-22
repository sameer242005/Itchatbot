import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import MyTickets from '../components/MyTickets'
import SettingsPage from '../components/SettingsPage'
import ChatBot from '../components/ChatBot'

const allTickets = [
  { id: 'TKT-001', summary: 'VPN not connecting', category: 'Network', priority: 'High', status: 'Open', date: '2026-02-20' },
  { id: 'TKT-002', summary: 'Laptop screen flickering', category: 'Hardware', priority: 'Medium', status: 'In Progress', date: '2026-02-19' },
  { id: 'TKT-003', summary: 'Cannot access shared drive', category: 'Access', priority: 'High', status: 'Open', date: '2026-02-18' },
  { id: 'TKT-004', summary: 'Outlook not syncing emails', category: 'Software', priority: 'Low', status: 'Resolved', date: '2026-02-17' },
  { id: 'TKT-005', summary: 'Printer offline on 2nd floor', category: 'Hardware', priority: 'Medium', status: 'Open', date: '2026-02-16' },
  { id: 'TKT-006', summary: 'Cannot install software', category: 'Software', priority: 'Low', status: 'Resolved', date: '2026-02-15' },
  { id: 'TKT-007', summary: 'Monitor not detected', category: 'Hardware', priority: 'Medium', status: 'Resolved', date: '2026-02-14' },
]

const stats = [
  {
    label: 'Total Raised',
    value: allTickets.length,
    color: '#2563eb',
    bg: '#eff6ff',
    border: '#dbeafe',
    icon: '🎫',
  },
  {
    label: 'Open',
    value: allTickets.filter(t => t.status === 'Open').length,
    color: '#f97316',
    bg: '#fff7ed',
    border: '#ffedd5',
    icon: '🔓',
  },
  {
    label: 'In Progress',
    value: allTickets.filter(t => t.status === 'In Progress').length,
    color: '#ca8a04',
    bg: '#fefce8',
    border: '#fef9c3',
    icon: '⚙️',
  },
  {
    label: 'Resolved',
    value: allTickets.filter(t => t.status === 'Resolved').length,
    color: '#16a34a',
    bg: '#f0fdf4',
    border: '#dcfce7',
    icon: '✅',
  },
]

function UserDashboard() {
  const [activePage, setActivePage] = useState('tickets')

  const renderMain = () => {
    if (activePage === 'settings') return <SettingsPage />
    return (
      <>
        {/* Header */}
        <div style={{marginBottom:'24px'}}>
          <h1 style={{fontSize:'20px', fontWeight:'600', color:'#1e293b'}}>Welcome back user</h1>
          <p style={{fontSize:'13px', color:'#94a3b8', marginTop:'4px'}}>Here's a summary of your support tickets.</p>
        </div>

        {/* Stats Row */}
        <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:'14px', marginBottom:'28px'}}>
          {stats.map((s) => (
            <div key={s.label} style={{background:'white', borderRadius:'12px', border:`1px solid ${s.border}`, padding:'18px 20px', boxShadow:'0 1px 3px rgba(0,0,0,0.04)'}}>
              <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'10px'}}>
                <span style={{fontSize:'20px'}}>{s.icon}</span>
                <span style={{fontSize:'11px', fontWeight:'500', color:s.color, background:s.bg, padding:'2px 8px', borderRadius:'999px', border:`1px solid ${s.border}`}}>
                  {s.label}
                </span>
              </div>
              <p style={{fontSize:'28px', fontWeight:'700', color:s.color}}>{s.value}</p>
              <p style={{fontSize:'11px', color:'#94a3b8', marginTop:'2px'}}>{s.label} tickets</p>
            </div>
          ))}
        </div>

        {/* Tickets Table */}
        <MyTickets />
      </>
    )
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar activePage={activePage} setActivePage={setActivePage} role="user" />
      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 flex flex-col overflow-y-auto px-8 py-7">
          {renderMain()}
        </div>
        <div className="w-[420px] border-l border-slate-200 bg-white flex flex-col overflow-hidden">
          <ChatBot />
        </div>
      </div>
    </div>
  )
}

export default UserDashboard