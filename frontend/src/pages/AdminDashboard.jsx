import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import StatsCards from '../components/StatsCards'
import TicketTable from '../components/TicketTable'
import ChatBot from '../components/ChatBot'
import SettingsPage from '../components/SettingsPage'

function AdminDashboard() {
  const [activePage, setActivePage] = useState('dashboard')

  const renderMain = () => {
    if (activePage === 'settings') return <SettingsPage />
    return (
      <>
        <div className="mb-7">
          <h1 className="text-slate-800 text-xl font-semibold">Admin Dashboard 🛡️</h1>
          <p className="text-slate-400 text-sm mt-1">Overview of all tickets and system activity.</p>
        </div>
        <StatsCards />
        <div className="mt-8">
          <TicketTable />
        </div>
      </>
    )
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        role="admin"
      />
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

export default AdminDashboard