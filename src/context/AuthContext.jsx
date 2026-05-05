import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('clickhouse_admin_user')
    return saved ? JSON.parse(saved) : null
  })

  const login = (email, password) => {
    // Simple mock login
    if (email === 'admin@clickhouse.com' && password === 'admin123') {
      const userData = { email, role: 'admin', name: 'Admin ClickHouse' }
      setUser(userData)
      localStorage.setItem('clickhouse_admin_user', JSON.stringify(userData))
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('clickhouse_admin_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within an AuthProvider')
  return context
}
