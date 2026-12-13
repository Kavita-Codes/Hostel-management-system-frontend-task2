import { useNavigate } from 'react-router-dom'
import { Menu, Search } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Navbar({ setOpen }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-20 h-16 flex items-center gap-3 px-4 border-b border-black/10 bg-white">
      <button className="lg:hidden text-black" onClick={() => setOpen(true)}>
        <Menu size={22} />
      </button>

      <div className="hidden sm:flex items-center gap-2 px-3 h-9 rounded-lg border border-black/10 w-64 text-black/50">
        <Search size={16} />
        <input
          placeholder="Search..."
          className="bg-transparent outline-none text-sm w-full text-black"
        />
      </div>

      <div className="ml-auto flex items-center gap-3">
        <button className="px-4 py-2 rounded-lg border border-black/10 hover:border-violet-600 text-sm font-medium">
          {user?.name || 'Admin'}
        </button>

        <button
          onClick={handleLogout}
          className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium"
        >
          Logout
        </button>
      </div>
    </header>
  )
}
