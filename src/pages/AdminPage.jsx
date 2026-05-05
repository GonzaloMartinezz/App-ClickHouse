import { useState } from 'react'
import { useApartments } from '../context/ApartmentContext'
import { useAuth } from '../context/AuthContext'
import { Plus, Edit2, Trash2, Home, Search, LayoutDashboard, Settings, LogOut, Menu, X } from 'lucide-react'
import { formatPrice } from '../utils/formatPrice'
import AdminPropertyModal from '../components/admin/AdminPropertyModal'
import AdminSettings from '../components/admin/AdminSettings'

export default function AdminDashboard() {
  const { apartments, deleteApartment } = useApartments()
  const { logout } = useAuth()
  const [activeTab, setActiveTab] = useState('properties') // 'properties' | 'settings'
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [editingProperty, setEditingProperty] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredProperties = apartments.filter(apt => 
    apt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    apt.location.neighborhood.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleEdit = (property) => {
    setEditingProperty(property)
    setIsModalOpen(true)
  }

  const handleAddNew = () => {
    setEditingProperty(null)
    setIsModalOpen(true)
  }

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    setIsMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col lg:flex-row">
      
      {/* Sidebar Admin (Desktop) */}
      <aside className="w-64 bg-brand-dark text-white hidden lg:flex flex-col sticky top-0 h-screen shrink-0 shadow-2xl">
        <div className="p-6 border-b border-white/10 flex items-center gap-2">
          <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
            <Home size={16} color="white" />
          </div>
          <span className="text-lg font-bold tracking-tight">Admin<span className="text-brand">Panel</span></span>
        </div>
        
        <nav className="flex-1 p-4 flex flex-col gap-1">
          <button 
            onClick={() => setActiveTab('properties')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'properties' ? 'bg-brand text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <LayoutDashboard size={18} /> Propiedades
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'settings' ? 'bg-brand text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <Settings size={18} /> Configuración
          </button>
        </nav>

        <div className="p-4 border-t border-white/10">
          <button 
            onClick={logout}
            className="flex items-center gap-3 px-4 py-3 w-full text-white/60 hover:text-white hover:bg-white/5 rounded-xl font-medium transition-colors"
          >
            <LogOut size={18} /> Salir
          </button>
        </div>
      </aside>

      {/* Mobile Admin Header */}
      <div className="lg:hidden bg-brand-dark text-white p-4 flex items-center justify-between sticky top-0 z-[60] shadow-xl">
         <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
              <Home size={16} color="white" />
            </div>
            <span className="font-bold tracking-tight">Admin<span className="text-brand">Panel</span></span>
         </div>
         <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 bg-white/10 rounded-xl"
         >
           {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
         </button>
      </div>

      {/* Mobile Admin Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[55] bg-brand-dark/95 backdrop-blur-sm animate-in fade-in duration-300 flex flex-col p-6 pt-24 gap-4">
           <button 
            onClick={() => handleTabChange('properties')}
            className={`flex items-center gap-4 p-5 rounded-2xl font-bold transition-all ${
              activeTab === 'properties' ? 'bg-brand text-white shadow-xl shadow-brand/20' : 'text-white/60 bg-white/5'
            }`}
          >
            <LayoutDashboard size={22} /> Propiedades
          </button>
          <button 
            onClick={() => handleTabChange('settings')}
            className={`flex items-center gap-4 p-5 rounded-2xl font-bold transition-all ${
              activeTab === 'settings' ? 'bg-brand text-white shadow-xl shadow-brand/20' : 'text-white/60 bg-white/5'
            }`}
          >
            <Settings size={22} /> Configuración
          </button>
          <div className="mt-auto pt-6 border-t border-white/10">
             <button 
              onClick={logout}
              className="flex items-center gap-4 p-5 w-full text-red-400 bg-red-400/5 rounded-2xl font-bold"
            >
              <LogOut size={22} /> Salir de Admin
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          
          {activeTab === 'properties' ? (
            <>
              {/* Header Content */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-brand-dark">Gestión de Propiedades</h1>
                  <p className="text-brand-gray text-sm">Agregá, editá o eliminá tus departamentos.</p>
                </div>
                <button
                  onClick={handleAddNew}
                  className="flex items-center justify-center gap-2 bg-brand text-white font-bold px-6 py-4 rounded-2xl hover:bg-brand-hover transition-all shadow-lg shadow-brand/20 active:scale-95"
                >
                  <Plus size={20} /> Nueva Propiedad
                </button>
              </div>

              {/* Table / List (Optimized for Mobile) */}
              <div className="bg-white rounded-3xl shadow-sm border border-brand-border overflow-hidden">
                <div className="p-4 border-b border-brand-border bg-brand-bg/30 flex items-center gap-3">
                  <Search size={18} className="text-brand-gray" />
                  <input 
                    type="text" 
                    placeholder="Buscar por título o zona..." 
                    className="bg-transparent border-none focus:ring-0 text-sm w-full text-brand-dark outline-none"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                {/* Table for Desktop, Cards for Mobile */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-brand-bg/50 text-brand-gray text-[10px] uppercase tracking-wider font-bold">
                        <th className="px-6 py-4">Propiedad</th>
                        <th className="px-6 py-4">Ubicación</th>
                        <th className="px-6 py-4">Precio</th>
                        <th className="px-6 py-4">Tipo</th>
                        <th className="px-6 py-4 text-right">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-border">
                      {filteredProperties.map(apt => (
                        <tr key={apt.id} className="hover:bg-brand-bg/20 transition-colors group">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <img src={apt.images[0]} alt="" className="w-12 h-12 rounded-lg object-cover border border-brand-border"/>
                              <div>
                                <div className="text-sm font-bold text-brand-dark group-hover:text-brand transition-colors line-clamp-1">{apt.title}</div>
                                <div className="text-xs text-brand-gray">{apt.specs.bedrooms} ambientes • {apt.specs.area}m²</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm font-medium text-brand-dark">{apt.location.neighborhood}</div>
                            <div className="text-xs text-brand-gray">{apt.location.address}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm font-bold text-brand-dark">{formatPrice(apt.price.amount, apt.price.currency)}</div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${apt.type === 'alquiler' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>{apt.type}</span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button onClick={() => handleEdit(apt)} className="p-2 text-brand-gray hover:text-brand hover:bg-brand/10 rounded-lg transition-all"><Edit2 size={16} /></button>
                              <button onClick={() => deleteApartment(apt.id)} className="p-2 text-brand-gray hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"><Trash2 size={16} /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Property Cards */}
                <div className="md:hidden divide-y divide-brand-border">
                  {filteredProperties.map(apt => (
                    <div key={apt.id} className="p-4 flex flex-col gap-4">
                       <div className="flex gap-4">
                          <img src={apt.images[0]} alt="" className="w-16 h-16 rounded-xl object-cover border border-brand-border shrink-0"/>
                          <div className="flex-1 min-w-0">
                             <div className="text-xs font-black text-brand uppercase tracking-widest mb-0.5">{apt.type}</div>
                             <div className="text-sm font-bold text-brand-dark line-clamp-1">{apt.title}</div>
                             <div className="text-xs text-brand-gray mt-1">{apt.location.neighborhood} • {formatPrice(apt.price.amount, apt.price.currency)}</div>
                          </div>
                       </div>
                       <div className="flex items-center gap-2">
                          <button 
                            onClick={() => handleEdit(apt)}
                            className="flex-1 py-2.5 bg-brand-bg text-brand-dark rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2"
                          >
                            <Edit2 size={14} /> Editar
                          </button>
                          <button 
                            onClick={() => deleteApartment(apt.id)}
                            className="flex-1 py-2.5 bg-red-50 text-red-600 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2"
                          >
                            <Trash2 size={14} /> Eliminar
                          </button>
                       </div>
                    </div>
                  ))}
                </div>

                {filteredProperties.length === 0 && (
                  <div className="py-20 text-center px-6">
                    <Home size={40} className="mx-auto text-brand-border mb-4" />
                    <p className="text-brand-gray font-medium">No se encontraron propiedades.</p>
                  </div>
                )}
              </div>
            </>
          ) : (
            <AdminSettings />
          )}

        </div>
      </main>

      <AdminPropertyModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        editingProperty={editingProperty}
      />
    </div>
  )
}
