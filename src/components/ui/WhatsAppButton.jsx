import { MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '../../utils/whatsapp'
import clsx from 'clsx'

export default function WhatsAppButton({ phone, message, ownerName, variant = 'full', className }) {
  const url = getWhatsAppUrl(phone, message)

  if (variant === 'icon') {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Contactar a ${ownerName} por WhatsApp`}
        className={clsx(
          'flex items-center justify-center w-11 h-11 bg-whatsapp text-white rounded-full shadow-md hover:bg-whatsapp-hover hover:scale-105 transition-all',
          className
        )}
      >
        <MessageCircle size={20} strokeWidth={2} />
      </a>
    )
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Contactar a ${ownerName} por WhatsApp`}
      className={clsx(
        'flex items-center justify-center gap-3 w-full py-4 bg-whatsapp text-white font-semibold rounded-xl shadow-md hover:bg-whatsapp-hover hover:shadow-lg transition-all active:scale-95 text-base',
        className
      )}
    >
      <MessageCircle size={22} strokeWidth={2} />
      Contactar por WhatsApp
    </a>
  )
}
