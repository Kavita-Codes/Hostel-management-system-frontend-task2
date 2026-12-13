import { Link } from 'react-router-dom'
import { BedDouble, Wallet, MessageSquareWarning, Bell } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Card from '../components/Card'
import Badge from '../components/Badge'
import { students, feeRecords, complaints, notices } from '../data/mockData'

export default function StudentDashboard() {
  const student = students[0]
  const myFees = feeRecords.filter((f) => f.rollNo === student.rollNo)
  const myComplaints = complaints.filter((c) => c.student === student.name)

  return (
    <div>
      <PageHeader
        title={`Hello, ${student.name}`}
        subtitle={`Room ${student.roomNo} · ${student.course} · ${student.year}`}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg grid place-items-center bg-violet-500/15 text-violet-600">
              <BedDouble size={22} />
            </div>
            <div>
              <p className="text-sm text-black/60">My Room</p>
              <p className="text-xl font-bold">{student.roomNo}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg grid place-items-center bg-violet-500/15 text-violet-600">
              <Wallet size={22} />
            </div>
            <div>
              <p className="text-sm text-black/60">Fee Status</p>
              <p className="text-xl font-bold">{student.feeStatus}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg grid place-items-center bg-violet-500/15 text-violet-600">
              <MessageSquareWarning size={22} />
            </div>
            <div>
              <p className="text-sm text-black/60">My Complaints</p>
              <p className="text-xl font-bold">{myComplaints.length}</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <Card title="My Fee Records">
          <ul className="divide-y divide-black/5">
            {myFees.map((f) => (
              <li key={f.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium">{f.month}</p>
                  <p className="text-xs text-black/60">₹{f.amount}</p>
                </div>
                <Badge>{f.status}</Badge>
              </li>
            ))}
          </ul>
        </Card>

        <Card
          title="Latest Notices"
          action={
            <Link to="/notices" className="text-sm text-violet-600 font-medium">
              View all
            </Link>
          }
        >
          <ul className="space-y-3">
            {notices.slice(0, 3).map((n) => (
              <li key={n.id} className="flex gap-3">
                <Bell size={18} className="text-violet-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">{n.title}</p>
                  <p className="text-xs text-black/60">
                    {n.date} · {n.by}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}
