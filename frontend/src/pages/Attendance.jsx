import { useState } from 'react'
import { UserCheck, UserX, CalendarOff } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import Card from '../components/Card'
import Badge from '../components/Badge'
import Table from '../components/Table'
import { attendance } from '../data/mockData'

export default function Attendance() {
  const [date, setDate] = useState('2026-12-09')

  const present = attendance.filter((a) => a.status === 'Present').length
  const absent = attendance.filter((a) => a.status === 'Absent').length
  const leave = attendance.filter((a) => a.status === 'Leave').length

  return (
    <div>
      <PageHeader
        title="Attendance Management"
        subtitle="Daily attendance at a glance"
        action={
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-3 py-2 rounded-lg bg-transparent border border-black/10 outline-none focus:border-violet-600"
          />
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Present" value={present} icon={UserCheck} />
        <StatCard title="Absent" value={absent} icon={UserX} />
        <StatCard title="On Leave" value={leave} icon={CalendarOff} />
      </div>

      <div className="mt-4">
        <Card title="Attendance Records">
          <Table
            columns={[
              { key: 'student', label: 'Student' },
              { key: 'roomNo', label: 'Room No' },
              { key: 'date', label: 'Date' },
              {
                key: 'status',
                label: 'Status',
                render: (row) => <Badge>{row.status}</Badge>,
              },
            ]}
            data={attendance}
          />
        </Card>
      </div>
    </div>
  )
}
