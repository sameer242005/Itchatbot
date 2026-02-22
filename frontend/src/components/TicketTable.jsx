const tickets = [
  { id: 'TKT-001', summary: 'VPN not connecting', category: 'Network', priority: 'High', status: 'Open' },
  { id: 'TKT-002', summary: 'Laptop screen flickering', category: 'Hardware', priority: 'Medium', status: 'In Progress' },
  { id: 'TKT-003', summary: 'Cannot access shared drive', category: 'Access', priority: 'High', status: 'Open' },
  { id: 'TKT-004', summary: 'Outlook not syncing emails', category: 'Software', priority: 'Low', status: 'Resolved' },
  { id: 'TKT-005', summary: 'Printer offline on 2nd floor', category: 'Hardware', priority: 'Medium', status: 'Open' },
]

const priorityStyles = {
  High: 'bg-red-50 text-red-500',
  Medium: 'bg-orange-50 text-orange-500',
  Low: 'bg-green-50 text-green-600',
}

const statusStyles = {
  Open: 'bg-blue-50 text-blue-500',
  'In Progress': 'bg-yellow-50 text-yellow-600',
  Resolved: 'bg-green-50 text-green-600',
}

function TicketTable() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-slate-700 text-sm font-semibold">Recent Tickets</h2>
        <button className="text-xs text-blue-500 hover:text-blue-600 transition">View all</button>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="text-left px-5 py-3.5 text-xs text-slate-400 font-medium">ID</th>
              <th className="text-left px-5 py-3.5 text-xs text-slate-400 font-medium">Summary</th>
              <th className="text-left px-5 py-3.5 text-xs text-slate-400 font-medium">Category</th>
              <th className="text-left px-5 py-3.5 text-xs text-slate-400 font-medium">Priority</th>
              <th className="text-left px-5 py-3.5 text-xs text-slate-400 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket, i) => (
              <tr key={ticket.id} className={`border-b border-slate-50 hover:bg-slate-50 transition ${i === tickets.length - 1 ? 'border-0' : ''}`}>
                <td className="px-5 py-3.5 text-slate-400 font-mono text-xs">{ticket.id}</td>
                <td className="px-5 py-3.5 text-slate-700">{ticket.summary}</td>
                <td className="px-5 py-3.5 text-slate-500">{ticket.category}</td>
                <td className="px-5 py-3.5">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${priorityStyles[ticket.priority]}`}>
                    {ticket.priority}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusStyles[ticket.status]}`}>
                    {ticket.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default TicketTable