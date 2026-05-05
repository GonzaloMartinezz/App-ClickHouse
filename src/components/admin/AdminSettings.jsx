// Updated icons to fix import error
import { useState } from 'react'
import { useSettings } from '../../context/SettingsContext'
import { Save, Globe, Phone, User, Palette, Mail, Camera, ExternalLink } from 'lucide-react'

export default function AdminSettings() {
  const { settings, updateSettings } = useSettings()
  const [formData, setFormData] = useState(settings)
  const [saved, setSaved] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    updateSettings(formData)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-brand-dark">Configuración General</h2>
        <p className="text-brand-gray text-sm">Personalizá la identidad, colores y datos de contacto de tu sitio.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Identidad */}
        <section className="bg-white p-8 rounded-3xl border border-brand-border shadow-sm space-y-6">
          <div className="flex items-center gap-2 text-brand font-bold text-xs uppercase tracking-widest">
            <Globe size={14} /> Identidad del Sitio
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] font-bold text-brand-gray uppercase mb-2">Nombre de la Inmobiliaria</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand outline-none"
                value={formData.siteName}
                onChange={e => setFormData({ ...formData, siteName: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-brand-gray uppercase mb-2">Eslogan / Tagline</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand outline-none"
                value={formData.siteTagline}
                onChange={e => setFormData({ ...formData, siteTagline: e.target.value })}
              />
            </div>
          </div>
        </section>

        {/* Propietario */}
        <section className="bg-white p-8 rounded-3xl border border-brand-border shadow-sm space-y-6">
          <div className="flex items-center gap-2 text-brand font-bold text-xs uppercase tracking-widest">
            <User size={14} /> Perfil del Dueño
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] font-bold text-brand-gray uppercase mb-2">Nombre Completo</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand outline-none"
                value={formData.ownerName}
                onChange={e => setFormData({ ...formData, ownerName: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-brand-gray uppercase mb-2">URL Foto de Perfil</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand outline-none"
                value={formData.ownerPhoto}
                onChange={e => setFormData({ ...formData, ownerPhoto: e.target.value })}
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[10px] font-bold text-brand-gray uppercase mb-2">Biografía / Presentación</label>
              <textarea
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand outline-none"
                value={formData.ownerBio}
                onChange={e => setFormData({ ...formData, ownerBio: e.target.value })}
              />
            </div>
          </div>
        </section>

        {/* Contacto y Redes */}
        <section className="bg-white p-8 rounded-3xl border border-brand-border shadow-sm space-y-6">
          <div className="flex items-center gap-2 text-brand font-bold text-xs uppercase tracking-widest">
            <Phone size={14} /> Contacto y Redes Sociales
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] font-bold text-brand-gray uppercase mb-2 items-center gap-2">
                <Phone size={12} /> WhatsApp (Prefijo + Número)
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand outline-none"
                value={formData.contactPhone}
                onChange={e => setFormData({ ...formData, contactPhone: e.target.value })}
                placeholder="549381..."
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-brand-gray uppercase mb-2 items-center gap-2">
                <Mail size={12} /> Email de Contacto
              </label>
              <input
                type="email"
                className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand outline-none"
                value={formData.contactEmail}
                onChange={e => setFormData({ ...formData, contactEmail: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-brand-gray uppercase mb-2 items-center gap-2">
                <Camera size={12} /> Instagram URL
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand outline-none"
                value={formData.socialLinks.instagram}
                onChange={e => setFormData({ ...formData, socialLinks: { ...formData.socialLinks, instagram: e.target.value } })}
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-brand-gray uppercase mb-2 items-center gap-2">
                <ExternalLink size={12} /> Facebook URL
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand outline-none"
                value={formData.socialLinks.facebook}
                onChange={e => setFormData({ ...formData, socialLinks: { ...formData.socialLinks, facebook: e.target.value } })}
              />
            </div>
          </div>
        </section>

        {/* Estética */}
        <section className="bg-white p-8 rounded-3xl border border-brand-border shadow-sm space-y-6">
          <div className="flex items-center gap-2 text-brand font-bold text-xs uppercase tracking-widest">
            <Palette size={14} /> Estética y Colores
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] font-bold text-brand-gray uppercase mb-2">Color Principal (Hex)</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  className="w-12 h-12 rounded-lg border border-brand-border cursor-pointer overflow-hidden p-0"
                  value={formData.colors.brand}
                  onChange={e => setFormData({ ...formData, colors: { ...formData.colors, brand: e.target.value } })}
                />
                <input
                  type="text"
                  className="flex-1 px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand outline-none uppercase"
                  value={formData.colors.brand}
                  onChange={e => setFormData({ ...formData, colors: { ...formData.colors, brand: e.target.value } })}
                />
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center justify-between sticky bottom-4 bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-brand-border shadow-xl">
          {saved ? (
            <span className="text-emerald-600 font-bold text-sm ml-4 flex items-center gap-2">
              ✓ Cambios guardados correctamente
            </span>
          ) : (
            <span className="text-brand-gray text-sm ml-4 italic">No olvides guardar tus cambios</span>
          )}
          <button
            type="submit"
            className="bg-brand text-white font-bold px-10 py-3 rounded-xl hover:bg-brand-hover transition-all shadow-lg shadow-brand/20 active:scale-95 flex items-center gap-2"
          >
            <Save size={18} /> Guardar Todo
          </button>
        </div>
      </form>
    </div>
  )
}
