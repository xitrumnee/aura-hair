'use client'

import { useEffect, useRef } from 'react'
import { useStudioStore } from '@/store/useStudioStore'

export default function TryOnCanvas() {
  const {
    originalImage,
    styledImage,
    comparing,
    setComparing,
  } = useStudioStore()

  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const imgEl = container.querySelector('.tryon-img')
    if (!imgEl) return

    const updateSplit = () => {
      const rect = container.getBoundingClientRect()
      if (comparing && imgEl instanceof HTMLImageElement) {
        imgEl.style.clipPath = `inset(0 ${rect.width}px 0 0)`
        imgEl.style.width = `${rect.width * 2}px`
        imgEl.style.height = `${rect.height}px`
      } else if (imgEl instanceof HTMLImageElement) {
        imgEl.style.clipPath = 'none'
        imgEl.style.width = '100%'
        imgEl.style.height = '100%'
      }
    }

    updateSplit()
    window.addEventListener('resize', updateSplit)
    return () => window.removeEventListener('resize', updateSplit)
  }, [comparing])

  const currentImage = comparing ? styledImage || originalImage : styledImage || originalImage

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-video rounded-2xl bg-lux-surface border border-lux-border overflow-hidden"
    >
      {currentImage && (
        <img
          className="tryon-img w-full h-full object-cover transition-opacity duration-300"
          src={currentImage}
          alt="Try-on result"
        />
      )}
      {comparing && originalImage && styledImage && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="w-px h-full bg-white shadow-lg transition-all duration-100"
            style={{ left: comparing ? '50%' : '0%', width: comparing ? '2px' : '0' }}
          />
        </div>
      )}
    </div>
  )
}