'use client'

import { useState } from 'react'
import { useStudioStore } from '@/store/useStudioStore'
import FaceScanner from '@/components/scanner/FaceScanner'
import TryOnCanvas from '@/components/studio/TryOnCanvas'
import BeforeAfterSlider from '@/components/studio/BeforeAfterSlider'
import StyleDrawer from '@/components/studio/StyleDrawer'
import ColorPicker from '@/components/studio/ColorPicker'
import { HAIR_STYLES, HairStyle } from '@/lib/data/hairstyles'
import { useEffect } from 'react'

export default function StudioPage() {
  const {
    isUploaded,
    faceShape,
    faceShapeConfidence,
    selectedStyle,
    selectedColor,
    adjustments,
    renderMode,
    hdLoading,
    hdResult,
    comparing,
    setComparing,
    setSelectedStyle,
    setSelectedColor,
    setAdjustments,
    setRenderMode,
  } = useStudioStore()

  const [showStyleDrawer, setShowStyleDrawer] = useState(true)
  const [isScanning, setIsScanning] = useState(false)

  // When a style is selected, automatically apply it
  useEffect(() => {
    if (selectedStyle) {
      // This would trigger the try-on pipeline
    }
  }, [selectedStyle])

  return (
    <div className="relative min-h-screen bg-lux-surface">
      {/* Header */}
      <header className="relative w-full px-6 py-8 z-10 flex flex-col gap-2">
        <h1 className="text-4xl font-serif text-lux-gold tracking-tight">
          AuraHair AI
        </h1>
        <p className="text-lux-muted max-w-2xl">
          Transform your look with virtual hairstyles and colors
        </p>
      </header>

      {/* Main content */}
      <main className="relative flex flex-col md:flex-row">
        {/* Left sidebar - Scanner or Upload */}
        <div className="w-full md:w-1/2 flex-1 bg-lux-surface border border-lux-border rounded-lg p-6">
          {!isUploaded ? (
            <FaceScanner
              onCapture={(imageDataUrl) => {
                // Store the captured image
                // In a full implementation, this would be stored in the store
              }}
            />
          ) : (
            <div className="p-4 text-center">
              <p className="text-xl font-semibold text-lux-ink">
                Your photo is ready!
              </p>
            </div>
          )}
        </div>

        {/* Right panel - Studio */}
        <div className="w-full md:w-1/2 flex-1 bg-lux-surface border border-lux-border rounded-lg p-6 flex flex-col">
          {/* Mode selector */}
          <div className="mb-6 flex justify-between items-center flex-wrap gap-4">
            <h2 className="text-2xl font-serif text-lux-gold">AuraHair Studio</h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setRenderMode('preview')}
                className={`px-4 py-2 rounded-full transition-colors ${
                  renderMode === 'preview'
                    ? 'bg-lux-gold text-lux-ink'
                    : 'bg-lux-surface-elev text-lux-ink hover:bg-lux-gold-elev'
                }`}
              >
                Instant Preview
              </button>
              <button
                onClick={() => setRenderMode('hd')}
                className={`px-4 py-2 rounded-full transition-colors ${
                  renderMode === 'hd'
                    ? 'bg-lux-gold text-lux-ink'
                    : 'bg-lux-surface-elev text-lux-ink hover:bg-lux-gold-elev'
                }`}
              >
                HD AI Render
              </button>
            </div>
          </div>

          {/* Main studio area */}
          <div className="flex-1">
            <TryOnCanvas />
            <BeforeAfterSlider />
          </div>

          {/* Selection info */}
          <div className="mt-6 flex justify-between items-center">
            <div className="text-sm text-lux-muted">
              {selectedStyle ? `Selected: ${selectedStyle.name}` : 'Select a hairstyle'}
              {selectedColor ? ` • ${selectedColor.name}` : ''}
            </div>
            <div className="flex items-center gap-2">
              {selectedStyle && (
                <button
                  onClick={() => setSelectedStyle(null)}
                  className="bg-lux-surface text-lux-ink px-4 py-2 rounded-full shadow-sm hover:bg-lux-gold-elev transition-colors"
                >
                  Clear Style
                </button>
              )}
              <button
                onClick={() => setShowStyleDrawer(!showStyleDrawer)}
                className="bg-lux-surface text-lux-ink px-4 py-2 rounded-full shadow-sm hover:bg-lux-gold-elev transition-colors"
              >
                Style Studio
              </button>
            </div>
          </div>

          {/* HD loading / result */}
          {hdLoading && (
            <div className="mt-6 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-lux-border border-t-lux-gold border-2 border-lux-surface-elev opacity-75" />
              <p className="mt-2 text-lux-muted">Processing in HD...</p>
            </div>
          )}
          {hdResult && (
            <div className="mt-6">
              <p className="text-lg font-semibold text-lux-ink">Your new look:</p>
              <img
                src={hdResult}
                alt="Final result"
                className="rounded-lg shadow-lg"
              />
            </div>
          )}
        </div>
      </main>

      {/* Style Drawer */}
      {showStyleDrawer && (
        <StyleDrawer />
      )}

      {/* Color Picker - only when renderMode === 'hd' */}
      {renderMode === 'hd' && (
        <ColorPicker />
      )}

      {/* Scanner overlay when scanning */}
      {isScanning && (
        <div className="absolute inset-0 bg-black opacity-50 z-20 flex items-center justify-center">
          <div className="bg-lux-surface-elev p-8 rounded-lg text-center">
            <h2 className="text-2xl font-serif text-lux-gold mb-4">
              Scanning your face...
            </h2>
            <p className="text-lux-muted">
              Make sure your face is centered in the frame and lighting is good.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}