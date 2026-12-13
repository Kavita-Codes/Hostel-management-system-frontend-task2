import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, GraduationCap, Users, DoorOpen, Wallet,
  MessageSquareWarning, CalendarCheck, UserCheck, Bell, UserCog,
  BarChart3, Settings, HelpCircle,
} from 'lucide-react'

const navGroups = [
  {
    title: 'Main',
    links: [
      { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
      { to: '/student-dashboard', label: 'Student Dashboard', icon: GraduationCap },
    ],
  },
  {
    title: 'Students',
    links: [
      { to: '/students', label: 'Student List', icon: Users, end: true },
      { to: '/students/add', label: 'Add Student', icon: Users },
    ],
  },
  {
    title: 'Rooms',
    links: [
      { to: '/rooms', label: 'Room List', icon: DoorOpen, end: true },
      { to: '/rooms/availability', label: 'Availability', icon: DoorOpen },
      { to: '/rooms/allocation', label: 'Allocation', icon: DoorOpen },
      { to: '/rooms/categories', label: 'Categories', icon: DoorOpen },
    ],
  },
  {
    title: 'Fees',
    links: [
      { to: '/fees', label: 'Fee Details', icon: Wallet, end: true },
      { to: '/fees/status', label: 'Payment Status', icon: Wallet },
      { to: '/fees/pending', label: 'Pending Payments', icon: Wallet },
      { to: '/fees/history', label: 'Payment History', icon: Wallet },
    ],
  },
  {
    title: 'Complaints',
    links: [
      { to: '/complaints', label: 'Complaint List', icon: MessageSquareWarning, end: true },
      { to: '/complaints/new', label: 'Submit Complaint', icon: MessageSquareWarning },
      { to: '/complaints/tracking', label: 'Status Tracking', icon: MessageSquareWarning },
      { to: '/complaints/resolve', label: 'Resolve Complaints', icon: MessageSquareWarning },
    ],
  },
  {
    title: 'More',
    links: [
      { to: '/attendance', label: 'Attendance', icon: CalendarCheck },
      { to: '/visitors', label: 'Visitors', icon: UserCheck },
      { to: '/notices', label: 'Notice Board', icon: Bell },
      { to: '/staff', label: 'Staff', icon: UserCog },
      { to: '/reports', label: 'Reports', icon: BarChart3 },
    ],
  },
  {
    title: 'Account',
    links: [
      { to: '/profile', label: 'Profile & Settings', icon: Settings },
      { to: '/help', label: 'Contact & Help', icon: HelpCircle },
    ],
  },
]

export default function Sidebar({ open, setOpen }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 shrink-0 border-r border-black/10 bg-white overflow-y-auto transition-transform
        ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="flex items-center px-5 h-16 border-b border-black/10">
          <span className="text-2xl font-bold">
            Mera<span className="text-violet-600">Hostel</span>
          </span>
        </div>

        <nav className="p-3">
          {navGroups.map((group) => (
            <div key={group.title} className="mb-4">
              <p className="px-3 mb-1 text-xs font-semibold uppercase text-black/60">
                {group.title}
              </p>
              {group.links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-lg text-sm mb-0.5 ${
                      isActive
                        ? 'bg-violet-600 text-white'
                        : 'text-black hover:bg-violet-500/10 hover:text-violet-600'
                    }`
                  }
                >
                  <link.icon size={18} />
                  {link.label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
      </aside>
    </>
  )
}
