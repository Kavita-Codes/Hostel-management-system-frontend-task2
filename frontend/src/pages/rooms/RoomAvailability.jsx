import { DoorOpen, BedDouble, Users } from 'lucide-react'
import PageHeader from '../../components/PageHeader'
import StatCard from '../../components/StatCard'
import Card from '../../components/Card'
import Table from '../../components/Table'
import { rooms } from '../../data/mockData'

export default function RoomAvailability() {
  const total = rooms.length
  const available = rooms.filter((r) => r.status === 'Available').length
  const full = rooms.filter((r) => r.status === 'Full').length

  const availableRooms = rooms.filter((r) => r.status === 'Available')

  const columns = [
    { key: 'number', label: 'Room No' },
    { key: 'category', label: 'Category' },
    { key: 'floor', label: 'Floor' },
    { key: 'rent', label: 'Rent (₹)', render: (row) => <span>₹{row.rent}</span> },
    { key: 'seats', label: 'Seats Left', render: (row) => <span>{row.capacity - row.occupied}</span> },
  ]

  return (
    <div>
      <PageHeader title="Room Availability" subtitle="See how many rooms are available" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Total Rooms" value={total} icon={DoorOpen} />
        <StatCard title="Available Rooms" value={available} icon={BedDouble} />
        <StatCard title="Occupied / Full" value={full} icon={Users} />
      </div>

      <div className="mt-4">
        <Card title="Available Rooms">
          <Table columns={columns} data={availableRooms} />
        </Card>
      </div>
    </div>
  )
}
