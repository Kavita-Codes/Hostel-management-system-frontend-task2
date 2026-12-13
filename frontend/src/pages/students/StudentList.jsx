import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import PageHeader from '../../components/PageHeader'
import Card from '../../components/Card'
import Badge from '../../components/Badge'
import Table from '../../components/Table'
import { students } from '../../data/mockData'

export default function StudentList() {
  const [list, setList] = useState(students)
  const [query, setQuery] = useState('')

  const filtered = list.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(query.toLowerCase())
  )

  const handleDelete = (id) => {
    if (confirm('Delete this student?')) {
      setList(list.filter((s) => s.id !== id))
    }
  }

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'rollNo', label: 'Roll No' },
    { key: 'roomNo', label: 'Room' },
    { key: 'course', label: 'Course' },
    {
      key: 'feeStatus',
      label: 'Fee Status',
      render: (row) => <Badge>{row.feeStatus}</Badge>,
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="flex items-center gap-3 text-sm">
          <Link to={`/students/${row.id}`} className="text-violet-600 font-medium">View</Link>
          <Link to={`/students/${row.id}/edit`} className="text-violet-600 font-medium">Edit</Link>
          <button onClick={() => handleDelete(row.id)} className="text-black/60 hover:text-black font-medium">Delete</button>
        </div>
      ),
    },
  ]

  return (
    <div>
      <PageHeader
        title="Student Management"
        subtitle="Manage all hostel students here"
        action={
          <Link to="/students/add" className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-medium flex items-center gap-2">
            <Plus size={16} /> Add Student
          </Link>
        }
      />

      <Card
        title="All Students"
        action={
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name / roll no..."
            className="w-full sm:w-64 mt-1 px-3 py-2 rounded-lg bg-transparent border border-black/10 outline-none focus:border-violet-600"
          />
        }
      >
        <Table columns={columns} data={filtered} />
      </Card>
    </div>
  )
}
