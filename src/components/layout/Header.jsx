import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Home, Search } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useSettings } from '../../context/SettingsContext'

export default function Header() {
  const { isAuthenticated } = useAuth()
  const { settings } = useSettings()
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-brand-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-brand rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Home size={18} color="white" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold text-brand-dark tracking-tight">
              {settings.siteName.split(/(?=[A-Z])/).map((part, i) => (
                <span key={i} className={i === 1 ? "text-brand" : ""}>{part}</span>
              ))}
            </span>
          </Link>



          {/* Nav desktop */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              to="/"
              className="px-4 py-2 text-sm font-medium text-brand-mid hover:text-brand-dark hover:bg-brand-bg rounded-full transition-all"
            >
              Inicio
            </Link>
            <Link
              to="/propietario"
              className="px-4 py-2 text-sm font-medium text-brand-mid hover:text-brand-dark hover:bg-brand-bg rounded-full transition-all"
            >
              El Dueño
            </Link>

            {/* Auth Button */}
            {isAuthenticated ? (
              <Link
                to="/admin"
                className="px-4 py-2 text-sm font-bold text-brand hover:bg-brand/5 rounded-full transition-all"
              >
                Panel Admin
              </Link>
            ) : (
              <a
                href="/#admin-login"
                className="px-4 py-2 text-sm font-medium text-brand-mid hover:text-brand-dark hover:bg-brand-bg rounded-full transition-all"
              >
                Log In
              </a>
            )}

            <div className="w-px h-6 bg-brand-border mx-2" />
            <a
              href={`https://wa.me/${settings.contactPhone}?text=Hola!%20Quiero%20publicar%20mi%20propiedad`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 bg-brand text-white text-sm font-semibold rounded-full hover:bg-brand-hover transition-colors shadow-sm hover:shadow-md"
            >
              Publicar
            </a>
          </nav>

          {/* Hamburger mobile */}
          <button
            className="md:hidden p-2 rounded-full hover:bg-brand-bg transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            {menuOpen ? <X size={22} className="text-brand-dark" /> : <Menu size={22} className="text-brand-dark" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-brand-border bg-white px-4 py-4 flex flex-col gap-2">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="px-4 py-3 text-sm font-medium text-brand-dark hover:bg-brand-bg rounded-xl transition-colors"
          >
            Inicio
          </Link>
          <a
            href="/#featured"
            onClick={() => setMenuOpen(false)}
            className="px-4 py-3 text-sm font-medium text-brand-dark hover:bg-brand-bg rounded-xl transition-colors"
          >
            Destacados
          </a>
          <Link
            to="/propietario"
            onClick={() => setMenuOpen(false)}
            className="px-4 py-3 text-sm font-medium text-brand-dark hover:bg-brand-bg rounded-xl transition-colors"
          >
            El Dueño
          </Link>

          {isAuthenticated ? (
            <Link
              to="/admin"
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 text-sm font-bold text-brand hover:bg-brand/5 rounded-xl transition-colors"
            >
              Panel Admin
            </Link>
          ) : (
            <a
              href="/#admin-login"
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 text-sm font-medium text-brand-dark hover:bg-brand-bg rounded-xl transition-colors"
            >
              Log In
            </a>
          )}

          <a
            href={`https://wa.me/${settings.contactPhone}?text=Hola!%20Quiero%20publicar%20mi%20propiedad`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 px-4 py-3 bg-brand text-white text-sm font-semibold rounded-xl text-center hover:bg-brand-hover transition-colors"
          >
            Publicar mi propiedad
          </a>
        </div>
      )}
    </header>
  )
}
