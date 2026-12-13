import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import Card from '../components/Card'
import { useAuth } from '../context/AuthContext'

export default function ProfileSettings() {
  const { user } = useAuth()

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    role: user?.role || 'Admin',
  })

  const [emailNotify, setEmailNotify] = useState(true)
  const [smsAlert, setSmsAlert] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
  }

  const inputClass =
    'w-full mt-1 px-3 py-2 rounded-lg bg-transparent border border-black/10 outline-none focus:border-violet-600'

  return (
    <div>
      <PageHeader title="Profile & Settings" subtitle="Manage your details and preferences" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card title="Profile">
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="text-sm text-black/60">Full Name</label>
              <input
                className={inputClass}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm text-black/60">Email</label>
              <input
                className={inputClass}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm text-black/60">Phone</label>
              <input
                className={inputClass}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm text-black/60">Role</label>
              <select
                className={inputClass}
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              >
                <option className="text-black">Admin</option>
                <option className="text-black">Warden</option>
                <option className="text-black">Staff</option>
              </select>
            </div>
            <button type="submit" className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-medium">
              Save Changes
            </button>
          </form>
        </Card>

        <Card title="Preferences">
          <div className="space-y-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={emailNotify}
                onChange={(e) => setEmailNotify(e.target.checked)}
                className="w-4 h-4 accent-violet-600"
              />
              <span className="text-sm">Email notifications</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={smsAlert}
                onChange={(e) => setSmsAlert(e.target.checked)}
                className="w-4 h-4 accent-violet-600"
              />
              <span className="text-sm">SMS alerts</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={true}
                readOnly
                className="w-4 h-4 accent-violet-600"
              />
              <span className="text-sm">Fee due reminders</span>
            </label>
          </div>
        </Card>
      </div>
    </div>
  )
}
