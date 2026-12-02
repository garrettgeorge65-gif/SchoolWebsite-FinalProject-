import { useEffect, useRef } from 'react'

// Loaded lazily (React.lazy) because it is not needed for first paint
export default function Modal({ item, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const prev = document.activeElement
    ref.current?.focus()
    const k = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; prev?.focus() }
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="modal-title" tabIndex={-1} ref={ref}
        className="max-h-[90vh] w-full max-w-2xl overflow-auto rounded-md bg-white" onClick={(e) => e.stopPropagation()}>
        <img src={item.img} alt={item.alt} className="aspect-video w-full object-cover" />
        <div className="p-6">
          <h2 id="modal-title" className="text-2xl">{item.title}</h2>
          <p className="mt-3 text-ink/80">{item.long}</p>
          <button className="btn-primary mt-6" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  )
}
