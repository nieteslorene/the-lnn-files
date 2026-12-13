import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export default function Modal({ title, onClose, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (!d.open) d.showModal()
  }, [])
  return (
    <dialog ref={ref} aria-label={title} className="paper overflow-y-auto"
      onCancel={(e) => { e.preventDefault(); e.stopPropagation(); onClose() }}
      onClick={(e) => e.target === ref.current && onClose()}>
      <div className="mb-4 flex items-start justify-between gap-4">
        <h2 className="text-xl">{title}</h2>
        <button className="btn-line !px-3" onClick={onClose} aria-label="Close"><X size={20} /></button>
      </div>
      {children}
    </dialog>
  )
}
