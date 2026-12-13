import { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import Card from '../../components/Card'
import Table from '../../components/Table'
import { students, rooms } from '../../data/mockData'

export default function RoomAllocation() {
  const [studentId, setStudentId] = useState('')
  const [roomId, setRoomId] = useState('')
  const [allocations, setAllocations] = useState([])

  const availableRooms = rooms.filter((r) => r.status === 'Available')

  const handleSubmit = (e) => {
    e.preventDefault()
    const student = students.find((s) => String(s.id) === studentId)
    const room = availableRooms.find((r) => String(r.id) === roomId)
    if (!student || !room) return

    setAllocations([
      ...allocations,
      {
        id: Date.now(),
        student: student.name,
        rollNo: student.rollNo,
        roomNo: room.number,
        date: new Date().toISOString().slice(0, 10),
      },
    ])
    setStudentId('')
    setRoomId('')
  }

  const columns = [
    { key: 'student', label: 'Student' },
    { key: 'rollNo', label: 'Roll No' },
    { key: 'roomNo', label: 'Room No' },
    { key: 'date', label: 'Date' },
    {
      key: 'action',
      label: 'Action',
      render: (row) => (
        <button
          onClick={() => setAllocations(allocations.filter((a) => a.id !== row.id))}
          className="text-black/60 hover:text-black font-medium text-sm"
        >
          Remove
        </button>
      ),
    },
  ]

  return (
    <div>
      <PageHeader title="Room Allocation" subtitle="Assign a room to a student" />

      <Card title="New Allocation">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div>
            <label className="text-sm text-black/60">Student</label>
            <select
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded-lg bg-transparent border border-black/10 outline-none focus:border-violet-600"
            >
              <option value="">Select Student</option>
              {students.map((s) => (
                <option key={s.id} value={s.id} className="text-black">{s.name} ({s.rollNo})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm text-black/60">Room</label>
            <select
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded-lg bg-transparent border border-black/10 outline-none focus:border-violet-600"
            >
              <option value="">Select Room</option>
              {availableRooms.map((r) => (
                <option key={r.id} value={r.id} className="text-black">{r.number} · {r.category}</option>
              ))}
            </select>
          </div>

          <button type="submit" className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-medium">
            Allocate
          </button>
        </form>
      </Card>

      <div className="mt-4">
        <Card title="Allocations">
          <Table columns={columns} data={allocations} />
        </Card>
      </div>
    </div>
  )
}
