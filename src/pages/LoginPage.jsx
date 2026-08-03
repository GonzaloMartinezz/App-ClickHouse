import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate, Navigate, Link } from 'react-router-dom'
import { Lock, Mail, AlertCircle, LogIn, ArrowLeft } from 'lucide-react'

export default function LoginPage() {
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

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />
  }

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-brand-bg/30 px-4 py-12 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-brand/20 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-brand-hover/20 rounded-full blur-3xl opacity-50 pointer-events-none" />
      
      <div className="max-w-md w-full relative z-10">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center justify-center w-14 h-14 bg-white rounded-2xl shadow-sm border border-brand-border text-brand hover:scale-105 hover:shadow-md transition-all mb-6">
            <Lock size={26} />
          </Link>
          <h1 className="text-3xl font-black text-brand-dark tracking-tight">Acceso Propietario</h1>
          <p className="text-brand-gray text-sm mt-3">Inicia sesión para gestionar tus publicaciones y administrar los departamentos.</p>
        </div>

        <div className="bg-white/90 backdrop-blur-xl p-8 sm:p-10 rounded-3xl shadow-xl border border-white">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-sm flex items-center gap-3 border border-red-100 shadow-sm animate-in fade-in slide-in-from-top-2">
                <AlertCircle size={18} className="shrink-0" /> 
                <span className="font-medium">{error}</span>
              </div>
            )}
            
            <div className="space-y-2">
              <label className="block text-[11px] font-bold text-brand-gray uppercase tracking-wider ml-1">Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-light group-focus-within:text-brand transition-colors" size={18} />
                <input 
                  type="email" 
                  required
                  placeholder="admin@clickhouse.com"
                  className="w-full pl-12 pr-4 py-4 bg-brand-bg/50 border border-brand-border rounded-2xl focus:ring-4 focus:ring-brand/10 focus:border-brand focus:bg-white outline-none transition-all text-sm font-medium"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[11px] font-bold text-brand-gray uppercase tracking-wider ml-1">Contraseña</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-light group-focus-within:text-brand transition-colors" size={18} />
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 bg-brand-bg/50 border border-brand-border rounded-2xl focus:ring-4 focus:ring-brand/10 focus:border-brand focus:bg-white outline-none transition-all text-sm font-medium"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-4 mt-2 bg-brand text-white font-bold rounded-2xl hover:bg-brand-hover hover:-translate-y-0.5 transition-all shadow-xl shadow-brand/20 flex items-center justify-center gap-2 active:scale-[0.98]"
            >
              <LogIn size={20} /> Entrar al Panel de Control
            </button>
          </form>
          
          <div className="mt-8 text-center">
             <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-gray hover:text-brand transition-colors">
               <ArrowLeft size={16} /> Volver al inicio
             </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
