import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Keyboard } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { X, Images } from 'lucide-react'

function LightboxModal({ images, startIndex, onClose }) {
  return (
    <div
      className="fixed inset-0 z-100 bg-black/95 flex items-center justify-center"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors z-10"
        aria-label="Cerrar"
      >
        <X size={22} />
      </button>
      <div className="w-full max-w-5xl px-4" onClick={e => e.stopPropagation()}>
        <Swiper
          modules={[Navigation, Pagination, Keyboard]}
          navigation
          pagination={{ clickable: true }}
          keyboard
          initialSlide={startIndex}
          className="rounded-2xl overflow-hidden"
        >
          {images.map((src, i) => (
            <SwiperSlide key={i}>
              <img
                src={src}
                alt={`Foto ${i + 1}`}
                className="w-full max-h-[80vh] object-contain"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  )
}

export default function ApartmentGallery({ images, title }) {
  const [lightbox, setLightbox] = useState(null)

  if (!images || images.length === 0) return null

  const main = images[0]
  const thumbs = images.slice(1, 5)

  return (
    <>
      {/* Desktop grid layout */}
      <div className="hidden md:grid grid-cols-2 gap-2 rounded-2xl overflow-hidden h-[480px] relative">
        {/* Main image */}
        <div
          className="relative cursor-pointer overflow-hidden group"
          onClick={() => setLightbox(0)}
        >
          <img
            src={main}
            alt={`${title} - foto principal`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Thumbnails 2x2 */}
        <div className="grid grid-cols-2 grid-rows-2 gap-2">
          {[0, 1, 2, 3].map(i => {
            const src = thumbs[i]
            if (!src) {
              return <div key={i} className="bg-brand-bg" />
            }
            return (
              <div
                key={i}
                className="relative cursor-pointer overflow-hidden group"
                onClick={() => setLightbox(i + 1)}
              >
                <img
                  src={src}
                  alt={`${title} - foto ${i + 2}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            )
          })}
        </div>

        {/* "Ver todas" button */}
        {images.length > 1 && (
          <button
            onClick={() => setLightbox(0)}
            className="absolute bottom-4 right-4 flex items-center gap-2 bg-white text-brand-dark text-sm font-semibold px-4 py-2.5 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all border border-brand-border"
          >
            <Images size={16} />
            Ver las {images.length} fotos
          </button>
        )}
      </div>

      {/* Mobile swiper */}
      <div className="md:hidden relative rounded-2xl overflow-hidden">
        <Swiper
          modules={[Navigation, Pagination, Keyboard]}
          pagination={{ clickable: true }}
          keyboard
          className="h-72"
          onSlideClick={swiper => setLightbox(swiper.activeIndex)}
        >
          {images.map((src, i) => (
            <SwiperSlide key={i}>
              <img
                src={src}
                alt={`${title} - foto ${i + 1}`}
                className="w-full h-full object-cover cursor-pointer"
              />
            </SwiperSlide>
          ))}
        </Swiper>
        <button
          onClick={() => setLightbox(0)}
          className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 bg-white/90 text-brand-dark text-xs font-semibold px-3 py-1.5 rounded-full shadow"
        >
          <Images size={12} />
          {images.length} fotos
        </button>
      </div>

      {lightbox !== null && (
        <LightboxModal images={images} startIndex={lightbox} onClose={() => setLightbox(null)} />
      )}
    </>
  )
}
