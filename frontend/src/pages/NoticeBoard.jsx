import { useState } from 'react'
import { Plus } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Card from '../components/Card'
import Badge from '../components/Badge'
import { notices as initialNotices } from '../data/mockData'

export default function NoticeBoard() {
  const [list, setList] = useState(initialNotices)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', category: '' })

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const addNotice = () => {
    if (!form.title) return
    const newNotice = {
      id: Date.now(),
      title: form.title,
      description: form.description,
      category: form.category || 'General',
      date: '2026-12-09',
      by: 'Warden',
    }
    setList([newNotice, ...list])
    setForm({ title: '', description: '', category: '' })
    setShowForm(false)
  }

  const inputCls =
    'w-full mt-1 px-3 py-2 rounded-lg bg-transparent border border-black/10 outline-none focus:border-violet-600'

  return (
    <div>
      <PageHeader
        title="Notice Board"
        subtitle="All hostel notices in one place"
        action={
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-medium flex items-center gap-2"
          >
            <Plus size={18} /> Add Notice
          </button>
        }
      />

      {showForm && (
        <div className="mb-4">
          <Card title="New Notice">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-sm text-black/60">Title</label>
                <input name="title" value={form.title} onChange={change} className={inputCls} />
              </div>
              <div>
                <label className="text-sm text-black/60">Category</label>
                <input name="category" value={form.category} onChange={change} className={inputCls} />
              </div>
            </div>
            <div className="mt-3">
              <label className="text-sm text-black/60">Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={change}
                rows={2}
                className={inputCls}
              />
            </div>
            <button
              onClick={addNotice}
              className="mt-3 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-medium"
            >
              Post Notice
            </button>
          </Card>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {list.map((n) => (
          <div
            key={n.id}
            className="rounded-xl border border-black/10 bg-white p-4 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-bold">{n.title}</h3>
              <p className="text-sm text-black/60 mt-1">{n.description}</p>
            </div>
            <div className="flex items-center justify-between mt-4">
              <span className="text-xs text-black/60">
                {n.date} • {n.by}
              </span>
              <Badge>{n.category}</Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
