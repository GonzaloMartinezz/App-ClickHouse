import { Home, Phone, Mail, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSettings } from '../../context/SettingsContext'

export default function Footer() {
  const { settings } = useSettings()

  return (
    <footer className="bg-brand-dark text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
                <Home size={16} color="white" strokeWidth={2.5} />
              </div>
              <span className="text-lg font-bold">
                {settings.siteName}
              </span>
            </div>
            <p className="text-brand-light text-sm leading-relaxed">
              {settings.siteTagline}. Alquiler y venta con contacto directo al dueño.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-sm mb-4 text-brand-bg uppercase tracking-wider">Navegación</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-brand-light hover:text-white text-sm transition-colors">Inicio</Link></li>
              <li><a href="/?filter=alquiler" className="text-brand-light hover:text-white text-sm transition-colors">Alquileres</a></li>
              <li><a href="/?filter=venta" className="text-brand-light hover:text-white text-sm transition-colors">Ventas</a></li>
              <li>
                <a
                  href={`https://wa.me/${settings.contactPhone}?text=Hola!%20Quiero%20publicar%20mi%20propiedad`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-light hover:text-brand text-sm transition-colors"
                >
                  Publicar propiedad
                </a>
              </li>
              <li><Link to="/admin" className="text-brand-light/30 hover:text-brand-light text-xs transition-colors">Admin</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm mb-4 text-brand-bg uppercase tracking-wider">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-brand-light text-sm">
                <MapPin size={14} className="text-brand shrink-0" />
                Tucumán, Argentina
              </li>
              <li className="flex items-center gap-3 text-brand-light text-sm">
                <Phone size={14} className="text-brand shrink-0" />
                +{settings.contactPhone}
              </li>
              <li className="flex items-center gap-3 text-brand-light text-sm">
                <Mail size={14} className="text-brand shrink-0" />
                {settings.contactEmail}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-mid pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-brand-gray text-xs">© 2025 {settings.siteName}. Todos los derechos reservados.</p>
          <p className="text-brand-gray text-xs">Hecho con ♥ en Tucumán</p>
        </div>
      </div>
    </footer>
  )
}
