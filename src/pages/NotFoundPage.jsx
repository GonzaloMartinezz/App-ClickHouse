import { Link, useNavigate } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFoundPage() {
  const navigate = useNavigate()
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-20">
      <div className="w-24 h-24 bg-[#FFF0F3] rounded-full flex items-center justify-center mx-auto mb-6">
        <Home size={40} className="text-brand" />
      </div>

      <h1 className="text-8xl font-extrabold text-brand-border mb-4 tracking-tight">404</h1>
      <h2 className="text-2xl font-bold text-brand-dark mb-3">Página no encontrada</h2>
      <p className="text-brand-gray mb-8 max-w-sm leading-relaxed">
        La propiedad o página que buscás no existe. Puede que haya sido removida o que la URL sea incorrecta.
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          to="/"
          className="flex items-center gap-2 px-6 py-3 bg-brand text-white font-semibold rounded-xl hover:bg-brand-hover transition-colors shadow-md"
        >
          <Home size={16} />
          Volver al inicio
        </Link>
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 px-6 py-3 border border-brand-border text-brand-mid font-medium rounded-xl hover:bg-brand-bg transition-colors"
        >
          <ArrowLeft size={16} />
          Página anterior
        </button>
      </div>
    </div>
  )
}
