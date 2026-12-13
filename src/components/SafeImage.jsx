import { useState } from 'react'

export default function SafeImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return <div className={`grid min-h-40 place-items-center border-2 border-dashed border-sage p-4 text-center label ${className}`}>Image placeholder: add {src}</div>
  }
  return <img src={src} alt={alt} loading="lazy" className={className} onError={() => setFailed(true)} />
}