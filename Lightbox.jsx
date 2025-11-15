import React, { useEffect } from 'react'

export default function Lightbox({ open, src, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose && onClose()
      if (e.key === 'ArrowLeft') onPrev && onPrev()
      if (e.key === 'ArrowRight') onNext && onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose, onPrev, onNext])

  if (!open) return null
  return (
    <div style={{position:'fixed', inset:0, display:'flex', alignItems:'center', justifyContent:'center', background:'rgba(0,0,0,0.9)', zIndex:9999}} onClick={onClose}>
      <button aria-label="close" onClick={(e)=>{e.stopPropagation(); onClose && onClose()}} style={{position:'absolute', top:20, right:20, background:'transparent', border:'none', color:'#fff', fontSize:20}}>✕</button>
      <button aria-label="prev" onClick={(e)=>{e.stopPropagation(); onPrev && onPrev()}} style={{position:'absolute', left:20, background:'transparent', border:'none', color:'#fff', fontSize:28}}>‹</button>
      <img src={src} alt="lightbox" style={{maxWidth:'92%', maxHeight:'86%'}} onClick={(e)=>e.stopPropagation()} />
      <button aria-label="next" onClick={(e)=>{e.stopPropagation(); onNext && onNext()}} style={{position:'absolute', right:20, background:'transparent', border:'none', color:'#fff', fontSize:28}}>›</button>
    </div>
  )
}
