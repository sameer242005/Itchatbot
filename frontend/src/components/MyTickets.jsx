import { useState } from 'react'

const allTickets = [
  { id: 'TKT-001', summary: 'VPN not connecting', category: 'Network', priority: 'High', status: 'Open', date: '2026-02-20' },
  { id: 'TKT-002', summary: 'Laptop screen flickering', category: 'Hardware', priority: 'Medium', status: 'In Progress', date: '2026-02-19' },
  { id: 'TKT-003', summary: 'Cannot access shared drive', category: 'Access', priority: 'High', status: 'Open', date: '2026-02-18' },
  { id: 'TKT-004', summary: 'Outlook not syncing emails', category: 'Software', priority: 'Low', status: 'Resolved', date: '2026-02-17' },
  { id: 'TKT-005', summary: 'Printer offline on 2nd floor', category: 'Hardware', priority: 'Medium', status: 'Open', date: '2026-02-16' },
  { id: 'TKT-006', summary: 'Cannot install software', category: 'Software', priority: 'Low', status: 'Resolved', date: '2026-02-15' },
  { id: 'TKT-007', summary: 'Monitor not detected', category: 'Hardware', priority: 'Medium', status: 'Resolved', date: '2026-02-14' },
]

const priorityStyles = {
  High: 'bg-red-50 text-red-500 border border-red-100',
  Medium: 'bg-orange-50 text-orange-500 border border-orange-100',
  Low: 'bg-green-50 text-green-600 border border-green-100',
}

const statusStyles = {
  Open: 'bg-blue-50 text-blue-500 border border-blue-100',
  'In Progress': 'bg-yellow-50 text-yellow-600 border border-yellow-100',
  Resolved: 'bg-green-50 text-green-600 border border-green-100',
}

function MyTickets() {
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')

  const filtered = allTickets.filter((t) => {
    const matchSearch =
      t.summary.toLowerCase().includes(search.toLowerCase()) ||
      t.id.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'All' || t.status === filterStatus
    return matchSearch && matchStatus
  })

  return (
    <div>
      <div className="mb-6">
        <h1 style={{fontSize:'20px', fontWeight:'600', color:'#1e293b'}}>My Tickets</h1>
            <br>
            </br>
            
      </div>

      {/* Toolbar */}
      <div style={{display:'flex', alignItems:'center', gap:'12px', marginBottom:'20px', flexWrap:'wrap'}}>
        
        {/* Search */}
        <div style={{position:'relative', flex:'1', minWidth:'200px', maxWidth:'320px'}}>
          <svg style={{position:'absolute', left:'12px', top:'50%', transform:'translateY(-50%)', width:'15px', height:'15px', color:'#94a3b8'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search by ID or summary..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{width:'100%', paddingLeft:'36px', paddingRight:'16px', paddingTop:'9px', paddingBottom:'9px', fontSize:'13px', border:'1px solid #e2e8f0', borderRadius:'8px', outline:'none', background:'white', color:'#334155', boxSizing:'border-box'}}
          />
        </div>

        {/* Filter buttons */}
        <div style={{display:'flex', alignItems:'center', gap:'6px'}}>
          {['All', 'Open', 'In Progress', 'Resolved'].map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              style={{
                padding:'8px 16px',
                borderRadius:'8px',
                fontSize:'12px',
                fontWeight:'500',
                border: filterStatus === s ? 'none' : '1px solid #e2e8f0',
                background: filterStatus === s ? '#2563eb' : 'white',
                color: filterStatus === s ? 'white' : '#64748b',
                cursor:'pointer',
                transition:'all 0.15s',
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{background:'white', borderRadius:'12px', border:'1px solid #f1f5f9', boxShadow:'0 1px 3px rgba(0,0,0,0.04)', overflow:'hidden'}}>
        <table style={{width:'100%', fontSize:'13px', borderCollapse:'collapse'}}>
          <thead>
            <tr style={{background:'#f8fafc', borderBottom:'1px solid #f1f5f9'}}>
              {['ID', 'Summary', 'Category', 'Priority', 'Status', 'Date'].map(h => (
                <th key={h} style={{textAlign:'left', padding:'12px 20px', fontSize:'11px', color:'#94a3b8', fontWeight:'600', textTransform:'uppercase', letterSpacing:'0.05em'}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} style={{textAlign:'center', padding:'48px', color:'#94a3b8', fontSize:'13px'}}>No tickets found</td>
              </tr>
            ) : (
              filtered.map((ticket, i) => (
                <tr key={ticket.id} style={{borderBottom: i === filtered.length - 1 ? 'none' : '1px solid #f8fafc'}}>
                  <td style={{padding:'14px 20px', color:'#3b82f6', fontFamily:'monospace', fontSize:'12px', fontWeight:'500'}}>{ticket.id}</td>
                  <td style={{padding:'14px 20px', color:'#334155', fontWeight:'500'}}>{ticket.summary}</td>
                  <td style={{padding:'14px 20px', color:'#64748b'}}>{ticket.category}</td>
                  <td style={{padding:'14px 20px'}}>
                    <span style={{padding:'3px 10px', borderRadius:'999px', fontSize:'11px', fontWeight:'500', ...getBadgeStyle(priorityStyles[ticket.priority])}}>
                      {ticket.priority}
                    </span>
                  </td>
                  <td style={{padding:'14px 20px'}}>
                    <span style={{padding:'3px 10px', borderRadius:'999px', fontSize:'11px', fontWeight:'500', ...getBadgeStyle(statusStyles[ticket.status])}}>
                      {ticket.status}
                    </span>
                  </td>
                  <td style={{padding:'14px 20px', color:'#94a3b8', fontSize:'12px'}}>{ticket.date}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p style={{fontSize:'11px', color:'#94a3b8', marginTop:'10px'}}>{filtered.length} ticket{filtered.length !== 1 ? 's' : ''} found</p>
    </div>
  )
}

// Helper to convert tailwind-like class strings to inline style objects
function getBadgeStyle(classStr) {
  if (!classStr) return {}
  if (classStr.includes('red')) return {background:'#fef2f2', color:'#ef4444', border:'1px solid #fee2e2'}
  if (classStr.includes('orange')) return {background:'#fff7ed', color:'#f97316', border:'1px solid #ffedd5'}
  if (classStr.includes('yellow')) return {background:'#fefce8', color:'#ca8a04', border:'1px solid #fef9c3'}
  if (classStr.includes('blue')) return {background:'#eff6ff', color:'#3b82f6', border:'1px solid #dbeafe'}
  if (classStr.includes('green')) return {background:'#f0fdf4', color:'#16a34a', border:'1px solid #dcfce7'}
  return {}
}

export default MyTickets