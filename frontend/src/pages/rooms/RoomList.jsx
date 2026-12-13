import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import PageHeader from '../../components/PageHeader'
import Card from '../../components/Card'
import Badge from '../../components/Badge'
import Table from '../../components/Table'
import { rooms } from '../../data/mockData'

export default function RoomList() {
  const columns = [
    { key: 'number', label: 'Room No' },
    { key: 'category', label: 'Category' },
    { key: 'floor', label: 'Floor' },
    { key: 'capacity', label: 'Capacity', render: (row) => <span>{row.occupied}/{row.capacity}</span> },
    { key: 'rent', label: 'Rent (₹)', render: (row) => <span>₹{row.rent}</span> },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <Badge>{row.status}</Badge>,
    },
    {
      key: 'action',
      label: 'Action',
      render: () => (
        <div className="flex items-center gap-3 text-sm">
          <button className="text-violet-600 font-medium">View</button>
          <button className="text-violet-600 font-medium">Edit</button>
        </div>
      ),
    },
  ]

  return (
    <div>
      <PageHeader
        title="Room Management"
        subtitle="View all hostel rooms here"
        action={
          <Link to="/rooms/allocation" className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-medium flex items-center gap-2">
            <Plus size={16} /> Allocate Room
          </Link>
        }
      />

      <Card title="All Rooms">
        <Table columns={columns} data={rooms} />
      </Card>
    </div>
  )
}
