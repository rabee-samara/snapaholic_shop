import { useState } from 'react'
// One image component for the whole site. Shows the photo if the file exists;
// `contain` is for logos (never cropped); photos use cover. Otherwise a soft placeholder (no broken-image icon). Lazy-loads by default (speed).
export default function SmartImage({ src, alt = '', className = '', eager = false, fallback = null, contain = false }) {
  const [ok, setOk] = useState(true)
  return (
    <div className={`relative grid place-items-center overflow-hidden bg-tint ${className}`}>
      {ok ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setOk(false)}
          className={`absolute inset-0 size-full ${contain ? 'object-contain p-3' : 'object-cover'}`}
        />
      ) : (
        fallback
      )}
    </div>
  )
}
