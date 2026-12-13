import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('mh_user')
    return saved ? JSON.parse(saved) : null
  })

  const login = (email, role = 'Admin') => {
    const name = email.split('@')[0]
    const loggedUser = { name, email, role }
    localStorage.setItem('mh_user', JSON.stringify(loggedUser))
    setUser(loggedUser)
  }

  const logout = () => {
    localStorage.removeItem('mh_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
