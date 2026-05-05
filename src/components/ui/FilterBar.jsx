import { useState, useEffect } from 'react'
import { Search, ChevronDown, SlidersHorizontal, BedDouble, Check, Sparkles, DollarSign, X, MapPin } from 'lucide-react'

const categories = [
  'Todos los tipos',
  'Departamentos',
  'Casas',
  'PH',
  'Duplex',
  'Lofts',
  'Oficinas',
  'Consultorios',
  'Locales',
  'Galpones',
  'Depósitos',
  'Terrenos',
  'Lotes',
  'Campos',
  'Quintas',
  'Chacras',
  'Barrios Cerrados',
  'Emprendimientos',
  'Edificios en Block',
  'Fondos de Comercio',
  'Cocheras',
  'Hoteles'
]

const ambientOptions = [
  { value: 'todos', label: 'Ambientes' },
  { value: '0', label: 'Monoambiente' },
  { value: '1', label: '1 Dormitorio' },
  { value: '2', label: '2 Dormitorios' },
  { value: '3', label: '3 Dormitorios' },
  { value: '4+', label: '4+ Dormitorios' }
]

const amenityOptions = [
  { id: 'cochera', label: 'Cochera' },
  { id: 'pileta', label: 'Pileta' },
  { id: 'parrilla', label: 'Parrilla' },
  { id: 'quincho', label: 'Quincho' },
  { id: 'seguridad', label: 'Seguridad' },
  { id: 'balcon', label: 'Balcón' },
  { id: 'patio', label: 'Patio' },
  { id: 'gimnasio', label: 'Gimnasio' },
  { id: 'sum', label: 'SUM' }
]

export default function FilterBar({ onFilterChange }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [mode, setMode] = useState('venta')
  const [category, setCategory] = useState('Departamentos')
  const [ambients, setAmbients] = useState('todos')
  const [sortBy, setSortBy] = useState('recientes')
  const [query, setQuery] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [currency, setCurrency] = useState('USD')
  const [selectedAmenities, setSelectedAmenities] = useState([])
  const [showAdvanced, setShowAdvanced] = useState(false)

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  const toggleAmenity = (id) => {
    setSelectedAmenities(prev => 
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    )
  }

  const handleSearch = () => {
    onFilterChange({
      mode,
      category,
      ambients,
      sortBy,
      query,
      minPrice,
      maxPrice,
      currency,
      amenities: selectedAmenities
    })
    setShowAdvanced(false)
    setIsMobileMenuOpen(false)
  }

  const activeFiltersCount = selectedAmenities.length + (minPrice ? 1 : 0) + (maxPrice ? 1 : 0)

  return (
    <div className="bg-white py-4 md:py-10 border-b border-brand-border shadow-sm relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* MOBILE VIEW: Compact Search Bar */}
        <div className="lg:hidden flex items-center gap-2">
          <div 
            onClick={() => setIsMobileMenuOpen(true)}
            className="flex-1 flex items-center gap-3 bg-brand-bg/50 border border-brand-border rounded-2xl px-4 py-3 cursor-pointer hover:bg-white transition-all"
          >
            <Search size={18} className="text-brand" />
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase text-brand tracking-widest">{mode} • {category}</span>
              <span className="text-sm font-medium text-brand-gray truncate">
                {query || "Barrio o palabra clave..."}
              </span>
            </div>
          </div>
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="w-12 h-12 bg-white border border-brand-border rounded-2xl flex items-center justify-center text-brand-dark shadow-sm relative"
          >
            <SlidersHorizontal size={20} />
            {activeFiltersCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>

        {/* DESKTOP VIEW: The Pill Bar */}
        <div className="hidden lg:flex max-w-6xl mx-auto flex-row items-stretch bg-white border border-brand-border rounded-full shadow-2xl overflow-hidden h-18">
          
          {/* Mode Selector */}
          <div className="flex items-center px-8 border-r border-brand-border bg-brand-bg/5 shrink-0">
            <div className="flex items-center gap-8">
              {['venta', 'alquiler'].map(m => (
                <label key={m} className="flex items-center gap-2 cursor-pointer group">
                  <div 
                    onClick={() => setMode(m)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      mode === m ? 'border-brand shadow-[0_0_10px_rgba(var(--color-brand-rgb),0.3)]' : 'border-brand-border bg-white'
                    }`}
                  >
                    {mode === m && <div className="w-2.5 h-2.5 bg-brand rounded-full animate-in zoom-in-50 duration-300" />}
                  </div>
                  <span className={`text-xs font-black uppercase tracking-widest transition-colors ${
                    mode === m ? 'text-brand-dark' : 'text-brand-gray'
                  }`}>{m}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Category Dropdown */}
          <div className="relative border-r border-brand-border flex-1 min-w-[160px]">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full h-full pl-8 pr-10 bg-transparent text-[13px] font-black text-brand-dark outline-none appearance-none cursor-pointer hover:bg-brand-bg/30 transition-colors uppercase tracking-tight"
            >
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-mid pointer-events-none" />
          </div>

          {/* Ambients Dropdown */}
          <div className="relative border-r border-brand-border flex-1 min-w-[140px]">
             <div className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-light pointer-events-none"><BedDouble size={16} /></div>
            <select
              value={ambients}
              onChange={(e) => setAmbients(e.target.value)}
              className="w-full h-full pl-11 pr-10 bg-transparent text-[13px] font-black text-brand-dark outline-none appearance-none cursor-pointer hover:bg-brand-bg/30 transition-colors uppercase tracking-tight"
            >
              {ambientOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-mid pointer-events-none" />
          </div>

          {/* Advanced Button */}
          <div className="relative border-r border-brand-border shrink-0">
            <button 
              onClick={() => setShowAdvanced(!showAdvanced)}
              className={`flex items-center gap-2 h-full px-6 text-[11px] font-black uppercase tracking-widest transition-all ${
                activeFiltersCount > 0 ? 'bg-brand/5 text-brand' : 'text-brand-gray hover:bg-brand-bg/30'
              }`}
            >
              <SlidersHorizontal size={14} />
              Más Filtros {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </button>
            
            {showAdvanced && (
              <div className="absolute top-full left-0 mt-4 bg-white border border-brand-border rounded-3xl shadow-2xl z-50 p-8 w-[600px] animate-in fade-in slide-in-from-top-4 duration-300">
                <div className="mb-10">
                  <div className="flex items-center gap-2 text-brand font-black text-[10px] uppercase tracking-[0.2em] mb-6"><DollarSign size={14} /> Rango de Precio</div>
                  <div className="grid grid-cols-3 gap-4">
                    <select value={currency} onChange={e => setCurrency(e.target.value)} className="h-12 px-4 rounded-xl border border-brand-border bg-brand-bg/10 text-xs font-bold outline-none"><option value="USD">USD</option><option value="ARS">ARS</option></select>
                    <input type="number" placeholder="Desde" className="h-12 px-4 rounded-xl border border-brand-border text-xs font-bold outline-none" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
                    <input type="number" placeholder="Hasta" className="h-12 px-4 rounded-xl border border-brand-border text-xs font-bold outline-none" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
                  </div>
                </div>
                <div className="mb-10">
                  <div className="flex items-center gap-2 text-brand font-black text-[10px] uppercase tracking-[0.2em] mb-6"><Sparkles size={14} /> Amenities</div>
                  <div className="grid grid-cols-3 gap-3">
                    {amenityOptions.map(amenity => (
                      <button key={amenity.id} onClick={() => toggleAmenity(amenity.id)} className={`flex items-center justify-between p-3 rounded-xl border text-[11px] font-bold transition-all ${selectedAmenities.includes(amenity.id) ? 'bg-brand text-white border-brand' : 'bg-white text-brand-dark border-brand-border'}`}>{amenity.label} {selectedAmenities.includes(amenity.id) && <Check size={14} />}</button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => { setSelectedAmenities([]); setMinPrice(''); setMaxPrice(''); handleSearch(); }} className="flex-1 py-4 bg-brand-bg text-brand-dark rounded-xl text-[10px] font-black uppercase tracking-widest">Limpiar</button>
                  <button onClick={handleSearch} className="flex-1 py-4 bg-brand text-white rounded-xl text-[10px] font-black uppercase tracking-widest">Aplicar</button>
                </div>
              </div>
            )}
          </div>

          <div className="flex-2 flex items-center px-4 bg-white">
            <input type="text" placeholder="Barrio o palabra clave..." className="w-full bg-transparent border-none outline-none text-sm px-4 text-brand-dark placeholder:text-brand-gray/50 font-medium" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSearch()} />
            <button onClick={handleSearch} className="w-12 h-12 bg-brand text-white rounded-full flex items-center justify-center hover:bg-brand-hover transition-all shadow-xl active:scale-90 shrink-0 ml-2"><Search size={22} /></button>
          </div>
        </div>

        {/* MOBILE FULL-SCREEN MODAL */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 bg-white z-[100] flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-brand-border">
              <h2 className="text-xl font-black text-brand-dark uppercase tracking-tight">Filtros</h2>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-brand-bg rounded-xl text-brand-dark"><X size={24} /></button>
            </div>

            {/* Content Scrollable */}
            <div className="flex-1 overflow-y-auto p-6 space-y-10 pb-32">
              
              {/* Mode */}
              <section>
                <div className="text-[10px] font-black text-brand-gray uppercase tracking-widest mb-4">Operación</div>
                <div className="grid grid-cols-2 gap-3">
                  {['venta', 'alquiler'].map(m => (
                    <button 
                      key={m}
                      onClick={() => setMode(m)}
                      className={`py-4 rounded-2xl border-2 font-bold uppercase text-xs transition-all ${mode === m ? 'border-brand bg-brand/5 text-brand' : 'border-brand-border text-brand-gray'}`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </section>

              {/* Category */}
              <section>
                <div className="text-[10px] font-black text-brand-gray uppercase tracking-widest mb-4">Tipo de Propiedad</div>
                <div className="relative">
                  <select 
                    value={category} 
                    onChange={e => setCategory(e.target.value)}
                    className="w-full p-4 rounded-2xl border-2 border-brand-border bg-white font-bold text-sm outline-none appearance-none"
                  >
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-gray" />
                </div>
              </section>

              {/* Location Query */}
              <section>
                <div className="text-[10px] font-black text-brand-gray uppercase tracking-widest mb-4">Ubicación / Palabra clave</div>
                <div className="relative">
                   <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand" />
                   <input 
                    type="text" 
                    placeholder="Barrio, calle, etc..."
                    className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-brand-border bg-white font-bold text-sm outline-none focus:border-brand"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                   />
                </div>
              </section>

              {/* Ambients */}
              <section>
                <div className="text-[10px] font-black text-brand-gray uppercase tracking-widest mb-4">Ambientes</div>
                <div className="grid grid-cols-3 gap-2">
                  {ambientOptions.map(opt => (
                    <button 
                      key={opt.value}
                      onClick={() => setAmbients(opt.value)}
                      className={`py-3 rounded-xl border font-bold text-[10px] uppercase transition-all ${ambients === opt.value ? 'bg-brand text-white border-brand' : 'bg-white text-brand-dark border-brand-border'}`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </section>

              {/* Prices */}
              <section>
                <div className="text-[10px] font-black text-brand-gray uppercase tracking-widest mb-4">Rango de Precio ({currency})</div>
                <div className="flex gap-4">
                   <input type="number" placeholder="Min" className="flex-1 p-4 rounded-2xl border-2 border-brand-border font-bold text-sm" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
                   <input type="number" placeholder="Max" className="flex-1 p-4 rounded-2xl border-2 border-brand-border font-bold text-sm" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                   {['USD', 'ARS'].map(c => (
                     <button key={c} onClick={() => setCurrency(c)} className={`py-2 rounded-xl border text-[10px] font-bold ${currency === c ? 'bg-brand-dark text-white' : 'bg-white text-brand-gray border-brand-border'}`}>{c}</button>
                   ))}
                </div>
              </section>

              {/* Amenities */}
              <section>
                <div className="text-[10px] font-black text-brand-gray uppercase tracking-widest mb-4">Características</div>
                <div className="grid grid-cols-2 gap-2">
                   {amenityOptions.map(amenity => (
                     <button key={amenity.id} onClick={() => toggleAmenity(amenity.id)} className={`p-3 rounded-xl border font-bold text-[11px] flex justify-between items-center ${selectedAmenities.includes(amenity.id) ? 'bg-brand text-white border-brand' : 'bg-white text-brand-dark border-brand-border'}`}>{amenity.label} {selectedAmenities.includes(amenity.id) && <Check size={14} />}</button>
                   ))}
                </div>
              </section>

            </div>

            {/* Footer Fixer */}
            <div className="p-6 bg-white border-t border-brand-border shadow-[0_-10px_20px_rgba(0,0,0,0.05)]">
               <button 
                onClick={handleSearch}
                className="w-full py-5 bg-brand text-white font-black rounded-2xl shadow-xl shadow-brand/20 uppercase tracking-[0.2em] text-sm active:scale-95 transition-all"
               >
                 Ver Resultados
               </button>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
