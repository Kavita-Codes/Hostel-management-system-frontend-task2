import { useParams, Link } from 'react-router-dom'
import PageHeader from '../../components/PageHeader'
import Card from '../../components/Card'
import Badge from '../../components/Badge'
import { students } from '../../data/mockData'

export default function StudentProfile() {
  const { id } = useParams()
  const student = students.find((s) => String(s.id) === id)

  if (!student) {
    return (
      <div>
        <PageHeader title="Student not found" subtitle="No student found with this id" />
        <Link to="/students" className="text-violet-600 font-medium">← Back to Students</Link>
      </div>
    )
  }

  const rows = [
    { label: 'Email', value: student.email },
    { label: 'Phone', value: student.phone },
    { label: 'Course', value: student.course },
    { label: 'Year', value: student.year },
    { label: 'Room', value: student.roomNo },
    { label: 'Fee Status', value: <Badge>{student.feeStatus}</Badge> },
    { label: 'Join Date', value: student.joinDate },
    { label: 'Guardian', value: student.guardian },
    { label: 'Address', value: student.address },
  ]

  return (
    <div>
      <PageHeader
        title={student.name}
        subtitle={student.rollNo}
        action={
          <Link to={`/students/${student.id}/edit`} className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-medium">
            Edit
          </Link>
        }
      />

      <Card title="Student Details">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {rows.map((r) => (
            <div key={r.label} className="border-b border-black/5 pb-2">
              <p className="text-xs text-black/60">{r.label}</p>
              <p className="text-sm font-medium mt-0.5">{r.value}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
