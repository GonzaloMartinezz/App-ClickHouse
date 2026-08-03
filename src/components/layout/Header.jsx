import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Home, Search, ChevronRight } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useSettings } from '../../context/SettingsContext'

export default function Header() {
  const { isAuthenticated } = useAuth()
  const { settings } = useSettings()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/90 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.04)]' 
        : 'bg-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-16' : 'h-24'}`}>

          {/* Left: Logo */}
          <div className="flex-1 flex justify-start">
            <Link to="/" className="flex items-center gap-2 group">
              <span className="text-2xl font-black text-brand-dark tracking-tighter">
                {settings.siteName.split(/(?=[A-Z])/).map((part, i) => (
                  <span key={i} className={i === 1 ? "text-brand" : ""}>{part}</span>
                ))}
                <span className="text-brand">.</span>
              </span>
            </Link>
          </div>

          {/* Center: Nav desktop */}
          <nav className="hidden md:flex flex-1 justify-center items-center gap-8">
            <Link
              to="/"
              className="text-[14px] font-bold text-brand-dark hover:text-brand transition-colors"
            >
              Inicio
            </Link>
            <Link
              to="/propietario"
              className="text-[14px] font-bold text-brand-gray hover:text-brand transition-colors"
            >
              El Dueño
            </Link>
          </nav>

          {/* Right: Actions */}
          <div className="hidden md:flex flex-1 justify-end items-center gap-4">
            {isAuthenticated ? (
              <Link
                to="/admin"
                className="text-[14px] font-bold text-brand-dark hover:text-brand transition-colors px-4"
              >
                Panel Admin
              </Link>
            ) : (
              <Link
                to="/login"
                className="text-[14px] font-bold text-brand-dark hover:text-brand transition-colors px-4"
              >
                Log In
              </Link>
            )}

            <a
              href={`https://wa.me/${settings.contactPhone}?text=Hola!%20Quiero%20alquilar%20o%20vender%20mi%20propiedad`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-brand-dark text-white text-[14px] font-bold rounded-full hover:bg-black hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98]"
            >
              Contactar
            </a>
          </div>

          {/* Hamburger mobile */}
          <div className="md:hidden flex-1 flex justify-end">
            <button
              className="p-2 rounded-xl hover:bg-brand-bg transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen ? <X size={26} className="text-brand-dark" /> : <Menu size={26} className="text-brand-dark" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${menuOpen ? 'max-h-[500px] border-t border-brand-border/50 opacity-100 bg-white' : 'max-h-0 opacity-0 bg-transparent'}`}>
        <div className="px-6 py-8 flex flex-col gap-6 shadow-[inset_0_4px_20px_rgba(0,0,0,0.02)]">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="text-lg font-bold text-brand-dark hover:text-brand transition-colors flex items-center justify-between"
          >
            Inicio
            <ChevronRight size={20} className="text-brand-light" />
          </Link>
          <a
            href="/#featured"
            onClick={() => setMenuOpen(false)}
            className="text-lg font-bold text-brand-dark hover:text-brand transition-colors flex items-center justify-between"
          >
            Destacados
            <ChevronRight size={20} className="text-brand-light" />
          </a>
          <Link
            to="/propietario"
            onClick={() => setMenuOpen(false)}
            className="text-lg font-bold text-brand-dark hover:text-brand transition-colors flex items-center justify-between"
          >
            El Dueño
            <ChevronRight size={20} className="text-brand-light" />
          </Link>

          <div className="h-px w-full bg-brand-border/60 my-2" />

          {isAuthenticated ? (
            <Link
              to="/admin"
              onClick={() => setMenuOpen(false)}
              className="text-lg font-black text-brand flex items-center justify-between"
            >
              Panel Admin
              <ChevronRight size={20} />
            </Link>
          ) : (
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="text-lg font-bold text-brand-dark hover:text-brand transition-colors flex items-center justify-between"
            >
              Log In
              <ChevronRight size={20} className="text-brand-light" />
            </Link>
          )}

          <a
            href={`https://wa.me/${settings.contactPhone}?text=Hola!%20Quiero%20alquilar%20o%20vender%20mi%20propiedad`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center justify-center gap-2 px-4 py-4 bg-brand-dark text-white text-lg font-bold rounded-full hover:bg-black transition-colors shadow-xl active:scale-[0.98]"
          >
            Contactar
          </a>
        </div>
      </div>
    </header>
  )
}
