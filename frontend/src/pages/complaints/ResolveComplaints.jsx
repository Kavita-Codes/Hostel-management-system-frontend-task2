import { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import Card from '../../components/Card'
import Badge from '../../components/Badge'
import Table from '../../components/Table'
import { complaints } from '../../data/mockData'

export default function ResolveComplaints() {
  const [list, setList] = useState(complaints)

  const markResolved = (id) => {
    setList((prev) => prev.map((c) => (c.id === id ? { ...c, status: 'Resolved' } : c)))
  }

  const columns = [
    { key: 'student', label: 'Student' },
    { key: 'title', label: 'Title' },
    { key: 'category', label: 'Category' },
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
    {
      key: 'action',
      label: 'Action',
      render: (row) =>
        row.status === 'Resolved' ? (
          <span className="text-sm text-black/60">Done</span>
        ) : (
          <button
            onClick={() => markResolved(row.id)}
            className="px-3 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium"
          >
            Mark Resolved
          </button>
        ),
    },
  ]

  return (
    <div>
      <PageHeader title="Resolve Complaints" subtitle="Mark a complaint as resolved once it is fixed" />

      <Card title="Open Complaints">
        <Table columns={columns} data={list} />
      </Card>
    </div>
  )
}
