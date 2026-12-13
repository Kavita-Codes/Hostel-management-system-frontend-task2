import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageHeader from '../../components/PageHeader'
import Card from '../../components/Card'
import { students } from '../../data/mockData'

const inputClass =
  'w-full mt-1 px-3 py-2 rounded-lg bg-transparent border border-black/10 outline-none focus:border-violet-600'

export default function SubmitComplaint() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    student: '',
    roomNo: '',
    category: 'Electrical',
    priority: 'Medium',
    title: '',
    description: '',
  })

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/complaints')
  }

  return (
    <div>
      <PageHeader title="Submit Complaint" subtitle="Write your problem here and submit" />

      <Card title="Complaint Form">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-black/60">Student</label>
            <select
              className={inputClass}
              value={form.student}
              onChange={(e) => update('student', e.target.value)}
              required
            >
              <option value="">Select student</option>
              {students.map((s) => (
                <option key={s.id} value={s.name}>{s.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm text-black/60">Room No</label>
            <input
              className={inputClass}
              value={form.roomNo}
              onChange={(e) => update('roomNo', e.target.value)}
              placeholder="e.g. A-101"
              required
            />
          </div>

          <div>
            <label className="text-sm text-black/60">Category</label>
            <select
              className={inputClass}
              value={form.category}
              onChange={(e) => update('category', e.target.value)}
            >
              {['Electrical', 'Plumbing', 'WiFi', 'Cleaning', 'Furniture', 'Other'].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm text-black/60">Priority</label>
            <select
              className={inputClass}
              value={form.priority}
              onChange={(e) => update('priority', e.target.value)}
            >
              {['High', 'Medium', 'Low'].map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="text-sm text-black/60">Title</label>
            <input
              className={inputClass}
              value={form.title}
              onChange={(e) => update('title', e.target.value)}
              placeholder="Short title"
              required
            />
          </div>

          <div className="sm:col-span-2">
            <label className="text-sm text-black/60">Description</label>
            <textarea
              className={inputClass}
              rows={4}
              value={form.description}
              onChange={(e) => update('description', e.target.value)}
              placeholder="Describe the problem in detail..."
            />
          </div>

          <div className="sm:col-span-2">
            <button type="submit" className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-medium">
              Submit Complaint
            </button>
          </div>
        </form>
      </Card>
    </div>
  )
}
