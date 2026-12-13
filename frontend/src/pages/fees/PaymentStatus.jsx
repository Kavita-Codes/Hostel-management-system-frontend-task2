import { useState } from 'react'
import { CheckCircle2, Clock, AlertTriangle } from 'lucide-react'
import PageHeader from '../../components/PageHeader'
import StatCard from '../../components/StatCard'
import Card from '../../components/Card'
import Badge from '../../components/Badge'
import Table from '../../components/Table'
import { feeRecords } from '../../data/mockData'

const filters = ['All', 'Paid', 'Pending', 'Overdue']

export default function PaymentStatus() {
  const [active, setActive] = useState('All')

  const paidCount = feeRecords.filter((f) => f.status === 'Paid').length
  const pendingCount = feeRecords.filter((f) => f.status === 'Pending').length
  const overdueCount = feeRecords.filter((f) => f.status === 'Overdue').length

  const rows = active === 'All' ? feeRecords : feeRecords.filter((f) => f.status === active)

  const columns = [
    { key: 'student', label: 'Student' },
    { key: 'month', label: 'Month' },
    { key: 'amount', label: 'Amount', render: (row) => `₹${row.amount.toLocaleString()}` },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <Badge>{row.status}</Badge>,
    },
  ]

  return (
    <div>
      <PageHeader title="Payment Status" subtitle="Who has paid and who is pending" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Paid" value={paidCount} icon={CheckCircle2} />
        <StatCard title="Pending" value={pendingCount} icon={Clock} />
        <StatCard title="Overdue" value={overdueCount} icon={AlertTriangle} />
      </div>

      <div className="mt-4">
        <Card title="Payment Records">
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
    </div>
  )
}
