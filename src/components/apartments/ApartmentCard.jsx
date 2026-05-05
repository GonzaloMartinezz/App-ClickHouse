import { Link } from 'react-router-dom'
import { Bed, Bath, Maximize2, MapPin, Mail, ChevronRight } from 'lucide-react'
import { formatPrice } from '../../utils/formatPrice'

export default function ApartmentCard({ apartment, view = 'grid' }) {
  const { slug, title, type, price, location, specs, images } = apartment

  if (view === 'list') {
    return (
      <article className="group bg-white rounded-2xl overflow-hidden border border-brand-border hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row h-full md:h-64">
        {/* Image - Left */}
        <Link to={`/departamento/${slug}`} className="relative w-full md:w-80 h-48 md:h-full shrink-0 overflow-hidden">
          <img
            src={images[0]}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold uppercase rounded-lg">
              {type}
            </span>
          </div>
          <div className="absolute bottom-3 left-3">
             <div className="text-[10px] text-white/80 font-bold uppercase tracking-widest mb-0.5">Departamento</div>
             <div className="text-2xl font-black text-white drop-shadow-lg">
               {formatPrice(price.amount, price.currency)}
             </div>
          </div>
        </Link>

        {/* Content - Right */}
        <div className="flex-1 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1 text-brand text-xs font-bold uppercase tracking-tighter">
                <MapPin size={12} />
                {location.neighborhood}
              </div>
            </div>
            <Link to={`/departamento/${slug}`}>
              <h3 className="text-xl font-bold text-brand-dark group-hover:text-brand transition-colors mb-2 line-clamp-1">
                {location.address}
              </h3>
            </Link>
            <p className="text-brand-gray text-sm line-clamp-2 mb-4">{title}</p>
          </div>

          <div className="flex items-center justify-between border-t border-brand-border pt-4">
            <div className="flex items-center gap-6">
              <div className="flex flex-col">
                <span className="text-xl font-bold text-brand-dark">{specs.area}</span>
                <span className="text-[10px] font-bold text-brand-gray uppercase tracking-widest">m² Tot.</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-brand-dark">{specs.bedrooms}</span>
                <span className="text-[10px] font-bold text-brand-gray uppercase tracking-widest">Dorm.</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-brand-dark">{specs.bathrooms}</span>
                <span className="text-[10px] font-bold text-brand-gray uppercase tracking-widest">Baños</span>
              </div>
            </div>
            
            <Link 
              to={`/departamento/${slug}`}
              className="hidden sm:flex items-center gap-2 bg-brand text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-brand-hover transition-all active:scale-95"
            >
              <Mail size={16} /> Consultar
            </Link>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-brand-border hover:shadow-2xl transition-all duration-500 flex flex-col h-full">
      {/* Image Header */}
      <Link to={`/departamento/${slug}`} className="relative aspect-[4/3] overflow-hidden shrink-0">
        <img
          src={images[0]}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
        />
        
        {/* Shadow Overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
        
        {/* Info on Image */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="text-[10px] text-white/80 font-bold uppercase tracking-widest mb-0.5">Departamento</div>
          <div className="text-2xl font-black text-white drop-shadow-lg">
            {formatPrice(price.amount, price.currency)}
          </div>
        </div>

        {/* Badges Top */}
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="px-3 py-1 bg-black/40 backdrop-blur-md text-white text-[10px] font-bold uppercase rounded-lg border border-white/20">
            {type}
          </span>
        </div>
      </Link>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div className="mb-4">
          <div className="flex items-center gap-1 text-brand text-[11px] font-bold uppercase tracking-tighter mb-1">
             <MapPin size={12} />
             {location.neighborhood}
          </div>
          <Link to={`/departamento/${slug}`}>
            <h3 className="font-bold text-brand-dark text-lg leading-tight group-hover:text-brand transition-colors line-clamp-1 mb-1">
              {location.address}
            </h3>
          </Link>
          <p className="text-brand-gray text-xs line-clamp-1">{title}</p>
        </div>

        {/* Specs Row */}
        <div className="flex items-center justify-between pt-4 border-t border-brand-border">
          <div className="flex items-center gap-4">
             <div className="flex flex-col">
                <span className="text-base font-black text-brand-dark">{specs.area}</span>
                <span className="text-[9px] font-bold text-brand-gray uppercase tracking-widest">m²</span>
             </div>
             <div className="flex flex-col">
                <span className="text-base font-black text-brand-dark">{specs.bedrooms}</span>
                <span className="text-[9px] font-bold text-brand-gray uppercase tracking-widest">Dorm.</span>
             </div>
             {specs.bathrooms > 0 && (
               <div className="flex flex-col">
                  <span className="text-base font-black text-brand-dark">{specs.bathrooms}</span>
                  <span className="text-[9px] font-bold text-brand-gray uppercase tracking-widest">Baños</span>
               </div>
             )}
          </div>
          
          <button className="w-10 h-10 rounded-full bg-brand-bg flex items-center justify-center text-brand hover:bg-brand hover:text-white transition-all group/btn">
            <ChevronRight size={20} className="group-hover/btn:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
      
      {/* Consult Button Floating (Mobile/Desktop on hover) */}
      <div className="absolute bottom-6 right-6 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10 hidden md:block">
        <Link 
          to={`/departamento/${slug}`}
          className="bg-brand text-white p-4 rounded-full shadow-2xl flex items-center gap-2 hover:bg-brand-hover transition-all scale-90 group-hover:scale-100"
        >
          <Mail size={20} />
        </Link>
      </div>
    </article>
  )
}
