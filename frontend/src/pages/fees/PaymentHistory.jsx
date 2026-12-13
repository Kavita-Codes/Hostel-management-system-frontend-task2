import PageHeader from '../../components/PageHeader'
import Card from '../../components/Card'
import Badge from '../../components/Badge'
import Table from '../../components/Table'
import { feeRecords } from '../../data/mockData'

export default function PaymentHistory() {
  const paid = feeRecords.filter((f) => f.status === 'Paid')

  const columns = [
    { key: 'student', label: 'Student' },
    { key: 'month', label: 'Month' },
    { key: 'amount', label: 'Amount', render: (row) => `₹${row.amount.toLocaleString()}` },
    { key: 'method', label: 'Method', render: (row) => <Badge>{row.method}</Badge> },
    { key: 'date', label: 'Paid Date' },
  ]

  return (
    <div>
      <PageHeader title="Payment History" subtitle="Record of all fees collected so far" />

      <Card title="Paid Records">
        <Table columns={columns} data={paid} />
      </Card>
    </div>
  )
}
