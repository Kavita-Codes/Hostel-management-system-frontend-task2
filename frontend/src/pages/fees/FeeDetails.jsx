import { Wallet, Clock, ListChecks } from 'lucide-react'
import PageHeader from '../../components/PageHeader'
import StatCard from '../../components/StatCard'
import Card from '../../components/Card'
import Badge from '../../components/Badge'
import Table from '../../components/Table'
import { feeRecords } from '../../data/mockData'

export default function FeeDetails() {
  const totalCollected = feeRecords.reduce((sum, f) => sum + f.paid, 0)
  const totalPending = feeRecords.reduce(
    (sum, f) => (f.status !== 'Paid' ? sum + (f.amount - f.paid) : sum),
    0
  )

  const columns = [
    { key: 'student', label: 'Student' },
    { key: 'month', label: 'Month' },
    { key: 'amount', label: 'Amount (₹)', render: (row) => `₹${row.amount.toLocaleString()}` },
    { key: 'paid', label: 'Paid (₹)', render: (row) => `₹${row.paid.toLocaleString()}` },
    { key: 'dueDate', label: 'Due Date' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <Badge>{row.status}</Badge>,
    },
  ]

  return (
    <div>
      <PageHeader title="Fee Management" subtitle="All students fee records in one place" />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <StatCard title="Total Collected" value={`₹${totalCollected.toLocaleString()}`} icon={Wallet} />
        <StatCard title="Total Pending" value={`₹${totalPending.toLocaleString()}`} icon={Clock} />
        <StatCard title="Total Records" value={feeRecords.length} icon={ListChecks} />
      </div>

      <div className="mt-4">
        <Card title="All Fee Records">
          <Table columns={columns} data={feeRecords} />
        </Card>
      </div>
    </div>
  )
}
