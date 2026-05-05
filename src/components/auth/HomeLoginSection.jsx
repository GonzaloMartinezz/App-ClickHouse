import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { Lock, Mail, AlertCircle, LogIn } from 'lucide-react'

export default function HomeLoginSection() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    
    if (login(email, password)) {
      navigate('/admin')
    } else {
      setError('Credenciales incorrectas.')
    }
  }

  if (isAuthenticated) return null

  return (
    <section id="admin-login" className="py-20 bg-brand-bg/50 border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm border border-brand-border text-brand">
              <Lock size={22} />
            </div>
            <h2 className="text-2xl font-bold text-brand-dark">Acceso Propietario</h2>
            <p className="text-brand-gray text-sm mt-2">Inicia sesión para gestionar tus publicaciones</p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-brand-border">
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-xl text-xs flex items-center gap-2 border border-red-100">
                  <AlertCircle size={14} /> {error}
                </div>
              )}
              
              <div>
                <label className="block text-[10px] font-bold text-brand-gray uppercase mb-2 ml-1">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-light" size={16} />
                  <input 
                    type="email" 
                    required
                    placeholder="admin@clickhouse.com"
                    className="w-full pl-11 pr-4 py-3 bg-brand-bg/50 border border-brand-border rounded-xl focus:ring-2 focus:ring-brand focus:bg-white outline-none transition-all text-sm"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-brand-gray uppercase mb-2 ml-1">Contraseña</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-light" size={16} />
                  <input 
                    type="password" 
                    required
                    placeholder="••••••••"
                    className="w-full pl-11 pr-4 py-3 bg-brand-bg/50 border border-brand-border rounded-xl focus:ring-2 focus:ring-brand focus:bg-white outline-none transition-all text-sm"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-3.5 bg-brand text-white font-bold rounded-xl hover:bg-brand-hover transition-all shadow-lg shadow-brand/10 flex items-center justify-center gap-2 active:scale-95"
              >
                <LogIn size={18} /> Entrar al Panel
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
