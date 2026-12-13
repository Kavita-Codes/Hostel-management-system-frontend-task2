import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import PageHeader from '../../components/PageHeader'
import Card from '../../components/Card'
import Badge from '../../components/Badge'
import Table from '../../components/Table'
import { complaints } from '../../data/mockData'

export default function ComplaintList() {
  const columns = [
    { key: 'student', label: 'Student' },
    { key: 'roomNo', label: 'Room' },
    { key: 'category', label: 'Category' },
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
      <PageHeader
        title="Complaint Management"
        subtitle="All student complaints in one place"
        action={
          <Link
            to="/complaints/new"
            className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-medium inline-flex items-center gap-2"
          >
            <Plus size={16} /> Submit Complaint
          </Link>
        }
      />

      <Card title="All Complaints">
        <Table columns={columns} data={complaints} />
      </Card>
    </div>
  )
}
