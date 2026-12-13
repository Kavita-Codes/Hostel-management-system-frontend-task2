import { useState } from 'react'
import { Users, LogIn, CalendarCheck } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import Card from '../components/Card'
import Badge from '../components/Badge'
import Table from '../components/Table'
import { visitors as initialVisitors } from '../data/mockData'

export default function Visitors() {
  const [list, setList] = useState(initialVisitors)
  const [form, setForm] = useState({ name: '', student: '', roomNo: '', purpose: '', inTime: '' })

  const total = list.length
  const inside = list.filter((v) => v.status === 'In').length
  const today = list.filter((v) => v.date === '2026-12-09').length

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const addVisitor = () => {
    if (!form.name) return
    const newVisitor = {
      id: Date.now(),
      name: form.name,
      student: form.student || '-',
      roomNo: form.roomNo || 'Gate',
      purpose: form.purpose || 'Visit',
      inTime: form.inTime || '-',
      outTime: '-',
      date: '2026-12-09',
      status: 'In',
    }
    setList([newVisitor, ...list])
    setForm({ name: '', student: '', roomNo: '', purpose: '', inTime: '' })
  }

  const inputCls =
    'w-full mt-1 px-3 py-2 rounded-lg bg-transparent border border-black/10 outline-none focus:border-violet-600'

  return (
    <div>
      <PageHeader title="Visitor Management" subtitle="Record of visiting guests" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Total Visitors" value={total} icon={Users} />
        <StatCard title="Currently Inside" value={inside} icon={LogIn} />
        <StatCard title="Total Today" value={today} icon={CalendarCheck} />
      </div>

      <div className="mt-4">
        <Card title="Add Visitor">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div>
              <label className="text-sm text-black/60">Name</label>
              <input name="name" value={form.name} onChange={change} className={inputCls} />
            </div>
            <div>
              <label className="text-sm text-black/60">Visiting Student</label>
              <input name="student" value={form.student} onChange={change} className={inputCls} />
            </div>
            <div>
              <label className="text-sm text-black/60">Room No</label>
              <input name="roomNo" value={form.roomNo} onChange={change} className={inputCls} />
            </div>
            <div>
              <label className="text-sm text-black/60">Purpose</label>
              <input name="purpose" value={form.purpose} onChange={change} className={inputCls} />
            </div>
            <div>
              <label className="text-sm text-black/60">In Time</label>
              <input name="inTime" value={form.inTime} onChange={change} className={inputCls} />
            </div>
          </div>
          <button
            onClick={addVisitor}
            className="mt-3 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-medium"
          >
            Add Visitor
          </button>
        </Card>
      </div>

      <div className="mt-4">
        <Card title="Visitor Log">
          <Table
            columns={[
              { key: 'name', label: 'Visitor Name' },
              { key: 'student', label: 'Visiting' },
              { key: 'roomNo', label: 'Room' },
              { key: 'purpose', label: 'Purpose' },
              { key: 'inTime', label: 'In Time' },
              { key: 'outTime', label: 'Out Time' },
              {
                key: 'status',
                label: 'Status',
                render: (row) => <Badge>{row.status}</Badge>,
              },
            ]}
            data={list}
          />
        </Card>
      </div>
    </div>
  )
}
