import { Clock } from 'lucide-react'
import PageHeader from '../../components/PageHeader'
import StatCard from '../../components/StatCard'
import Card from '../../components/Card'
import Badge from '../../components/Badge'
import Table from '../../components/Table'
import { feeRecords } from '../../data/mockData'

export default function PendingPayments() {
  const pending = feeRecords.filter((f) => f.status !== 'Paid')
  const totalPending = pending.reduce((sum, f) => sum + (f.amount - f.paid), 0)

  const columns = [
    { key: 'student', label: 'Student' },
    { key: 'rollNo', label: 'Roll No' },
    { key: 'month', label: 'Month' },
    { key: 'amount', label: 'Amount', render: (row) => `₹${row.amount.toLocaleString()}` },
    { key: 'dueDate', label: 'Due Date' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <Badge>{row.status}</Badge>,
    },
    {
      key: 'action',
      label: 'Action',
      render: () => (
        <button className="px-3 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium">
          Send Reminder
        </button>
      ),
    },
  ]

  return (
    <div>
      <PageHeader title="Pending Payments" subtitle="Send reminders to students with pending fees" />

      <StatCard title="Total Pending Amount" value={`₹${totalPending.toLocaleString()}`} icon={Clock} />

      <div className="mt-4">
        <Card title="Pending Records">
          <Table columns={columns} data={pending} />
        </Card>
      </div>
    </div>
  )
}
