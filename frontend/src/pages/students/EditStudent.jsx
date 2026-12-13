import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import PageHeader from '../../components/PageHeader'
import Card from '../../components/Card'
import { students } from '../../data/mockData'

export default function EditStudent() {
  const { id } = useParams()
  const navigate = useNavigate()
  const student = students.find((s) => String(s.id) === id)

  const [form, setForm] = useState({
    name: student?.name || '',
    rollNo: student?.rollNo || '',
    email: student?.email || '',
    phone: student?.phone || '',
    course: student?.course || '',
    year: student?.year || '',
    roomNo: student?.roomNo || '',
    guardian: student?.guardian || '',
    address: student?.address || '',
  })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate(-1)
  }

  const fields = [
    { name: 'name', label: 'Name' },
    { name: 'rollNo', label: 'Roll No' },
    { name: 'email', label: 'Email' },
    { name: 'phone', label: 'Phone' },
    { name: 'course', label: 'Course' },
    { name: 'year', label: 'Year' },
    { name: 'roomNo', label: 'Room No' },
    { name: 'guardian', label: 'Guardian' },
  ]

  return (
    <div>
      <PageHeader title="Edit Student" subtitle={`Update details of ${student?.name || 'Student'}`} />

      <Card title="Student Details">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fields.map((f) => (
              <div key={f.name}>
                <label className="text-sm text-black/60">{f.label}</label>
                <input
                  name={f.name}
                  value={form[f.name]}
                  onChange={handleChange}
                  className="w-full mt-1 px-3 py-2 rounded-lg bg-transparent border border-black/10 outline-none focus:border-violet-600"
                />
              </div>
            ))}
            <div className="md:col-span-2">
              <label className="text-sm text-black/60">Address</label>
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                className="w-full mt-1 px-3 py-2 rounded-lg bg-transparent border border-black/10 outline-none focus:border-violet-600"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 mt-5">
            <button type="submit" className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-medium">
              Update Student
            </button>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-4 py-2 rounded-lg border border-black/10 hover:border-violet-600"
            >
              Cancel
            </button>
          </div>
        </form>
      </Card>
    </div>
  )
}
