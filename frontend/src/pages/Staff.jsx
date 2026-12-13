import { useState } from 'react'
import { Users, UserCheck, CalendarOff, Plus } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import Card from '../components/Card'
import Badge from '../components/Badge'
import Table from '../components/Table'
import { staff as initialStaff } from '../data/mockData'

export default function Staff() {
  const [list] = useState(initialStaff)

  const total = list.length
  const active = list.filter((s) => s.status === 'Active').length
  const onLeave = list.filter((s) => s.status === 'On Leave').length

  return (
    <div>
      <PageHeader
        title="Hostel Staff Management"
        subtitle="Complete staff records"
        action={
          <button
            className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-medium flex items-center gap-2"
          >
            <Plus size={18} /> Add Staff
          </button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Total Staff" value={total} icon={Users} />
        <StatCard title="Active Staff" value={active} icon={UserCheck} />
        <StatCard title="On Leave" value={onLeave} icon={CalendarOff} />
      </div>

      <div className="mt-4">
        <Card title="Staff List">
          <Table
            columns={[
              { key: 'name', label: 'Name' },
              { key: 'role', label: 'Role' },
              { key: 'phone', label: 'Phone' },
              { key: 'shift', label: 'Shift' },
              { key: 'salary', label: 'Salary', render: (row) => `₹${row.salary.toLocaleString()}` },
              { key: 'joinDate', label: 'Join Date' },
              {
                key: 'status',
                label: 'Status',
                render: (row) => <Badge>{row.status}</Badge>,
              },
            ]}
            data={list}
          />
        </Card>
      </div>
    </div>
  )
}
