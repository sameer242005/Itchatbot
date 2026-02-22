const stats = [
  { label: 'Total Tickets', value: '128', change: '+12 this week', color: 'bg-blue-500' },
  { label: 'Open', value: '34', change: '4 high priority', color: 'bg-orange-400' },
  { label: 'Resolved', value: '89', change: '92% this month', color: 'bg-green-500' },
  { label: 'Avg. Response', value: '1.4h', change: 'Down from 2.1h', color: 'bg-purple-500' },
]

function StatsCards() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-500 text-xs font-medium">{stat.label}</span>
            <div className={`w-2 h-2 rounded-full ${stat.color}`} />
          </div>
          <p className="text-slate-800 text-2xl font-bold">{stat.value}</p>
          <p className="text-slate-400 text-xs mt-1">{stat.change}</p>
        </div>
      ))}
    </div>
  )
}

export default StatsCards