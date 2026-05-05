import clsx from 'clsx'

const variants = {
  alquiler: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
  venta: 'bg-blue-100 text-blue-700 border border-blue-200',
  disponible: 'bg-emerald-100 text-emerald-700',
  reservado: 'bg-amber-100 text-amber-700',
  vendido: 'bg-gray-100 text-gray-600',
  featured: 'bg-brand text-white',
}

export default function Badge({ variant = 'disponible', children, className }) {
  return (
    <span className={clsx(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold',
      variants[variant] || variants.disponible,
      className
    )}>
      {children}
    </span>
  )
}
