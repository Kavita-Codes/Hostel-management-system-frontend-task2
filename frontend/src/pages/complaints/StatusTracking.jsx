import { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import Card from '../../components/Card'
import Badge from '../../components/Badge'
import Table from '../../components/Table'
import { complaints } from '../../data/mockData'

const filters = ['All', 'Pending', 'In Progress', 'Resolved']

export default function StatusTracking() {
  const [active, setActive] = useState('All')

  const rows = active === 'All' ? complaints : complaints.filter((c) => c.status === active)

  const columns = [
    { key: 'id', label: 'Complaint ID', render: (row) => `#${row.id}` },
    { key: 'student', label: 'Student' },
    { key: 'title', label: 'Title' },
    { key: 'date', label: 'Date' },
    {
      key: 'priority',
      label: 'Priority',
      render: (row) => <Badge>{row.priority}</Badge>,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <Badge>{row.status}</Badge>,
    },
  ]

  return (
    <div>
      <PageHeader title="Status Tracking" subtitle="View the current status of a complaint" />

      <div className="flex items-center gap-2 flex-wrap mb-4">
        <Badge>1. Pending</Badge>
        <span className="text-black/60">→</span>
        <Badge>2. In Progress</Badge>
        <span className="text-black/60">→</span>
        <Badge>3. Resolved</Badge>
      </div>

      <Card title="Complaints">
        <div className="flex flex-wrap gap-2 mb-4">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium border ${
                active === f
                  ? 'bg-violet-600 text-white border-violet-600'
                  : 'bg-transparent border-black/10 hover:border-violet-600'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <Table columns={columns} data={rows} />
      </Card>
    </div>
  )
}
