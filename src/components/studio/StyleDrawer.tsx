'use client'

import { useStudioStore } from '@/store/useStudioStore'
import { getStylesByCategory, getBestStyleForFaceShape } from '@/lib/ai/hair-engine'
import { HAIR_STYLES } from '@/lib/data/hairstyles'
import type { HairStyle } from '@/lib/data/hairstyles'

interface StyleCardProps {
  style: HairStyle
  isSelected: boolean
  onSelect: (style: HairStyle) => void
}

function StyleCard({ style, isSelected, onSelect }: StyleCardProps) {
  return (
    <button
      onClick={() => onSelect(style)}
      className={`group flex flex-col items-center gap-2 rounded-xl p-3 border transition-all duration-200 cursor-pointer ${
        isSelected
          ? 'border-lux-gold bg-lux-surface-elev shadow-[0_0_15px_rgba(201,162,39,0.25)]'
          : 'border-lux-border bg-transparent hover:border-lux-border-lighter hover:bg-lux-surface hover:text-foreground'
      }`}
    >
      <div className="w-24 h-24 rounded-xl overflow-hidden border border-lux-border relative">
        <div className="absolute inset-0 bg-lux-surface flex items-center justify-center text-lux-muted text-xs">
          {style.name[0]}
        </div>
      </div>
      <h3 className="text-sm font-medium">{style.name}</h3>
      <span className="text-xs text-lux-muted">{style.texture} · {style.length}</span>
    </button>
  )
}

export default function StyleDrawer() {
  const {
    faceShape,
    selectedStyle,
    setSelectedStyle,
    setShowStyleDrawer,
  } = useStudioStore()

  const [filter, setFilter] = useState<'All' | 'Short' | 'Medium' | 'Long' | 'Unisex' | 'Women' | 'Men'>('All')
  const [categoryFilter, setCategoryFilter] = useState<'All' | HairStyle['category']>('All')

  const filteredStyles = HAIR_STYLES.filter((style) => {
    const matchesLength = filter === 'All' || style.length === filter
    const matchesCategory = categoryFilter === 'All' || style.category === categoryFilter
    return matchesLength && matchesCategory
  })

  const recommendedStyle = faceShape ? getBestStyleForFaceShape(faceShape) : undefined

  return (
    <aside
      className="fixed inset-0 z-50 bg-lux-ink transform transition-transform duration-300 flex flex-col"
      style={{ right: '-100%' }}
    >
      <div className="p-6 border-b border-lux-border flex justify-between items-center">
        <h2 className="text-xl font-serif font-bold text-lux-gold">AuraHair</h2>
        <button
          onClick={() => setShowStyleDrawer(false)}
          className="text-lux-muted hover:text-foreground"
        >
          ✕
        </button>
      </div>

      <div className="p-6 overflow-y-auto flex-1">
        <p className="text-lux-muted mb-6">
          Choose a hairstyle and color to see it applied to your photo.
        </p>

        {faceShape && recommendedStyle && (
          <div className="mb-6 p-4 rounded-xl bg-lux-surface-elev border border-lux-border">
            <p className="text-xs text-lux-gold font-semibold uppercase tracking-wider mb-2">
              Recommended for your face shape
            </p>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">{recommendedStyle.name}</span>
              <span className="text-xs text-lux-muted">({faceShape})</span>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button
            onClick={() => setFilter('All')}
            className={`px-3 py-1 rounded-full text-sm ${
              filter === 'All' ? 'bg-lux-gold text-lux-ink' : 'bg-lux-surface text-lux-muted border border-lux-border hover:bg-lux-surface-elev'
            }`}
          >
            All
          </button>
          {['Short', 'Medium', 'Long'].map((len) => (
            <button
              key={len}
              onClick={() => setFilter(len as any)}
              className={`px-3 py-1 rounded-full text-sm ${
                filter === len ? 'bg-lux-gold text-lux-ink' : 'bg-lux-surface text-lux-muted border border-lux-border hover:bg-lux-surface-elev'
              }`}
            >
              {len}
            </button>
          ))}
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button
            onClick={() => setCategoryFilter('All')}
            className={`px-3 py-1 rounded-full text-sm ${
              categoryFilter === 'All' ? 'bg-lux-gold text-lux-ink' : 'bg-lux-surface text-lux-muted border border-lux-border hover:bg-lux-surface-elev'
            }`}
          >
            All Styles
          </button>
          {['Women', 'Men', 'Unisex'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat as any)}
              className={`px-3 py-1 rounded-full text-sm ${
                categoryFilter === cat ? 'bg-lux-gold text-lux-ink' : 'bg-lux-surface text-lux-muted border border-lux-border hover:bg-lux-surface-elev'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Style cards */}
        <div className="grid grid-cols-2 gap-4">
          {filteredStyles.map((style) => (
            <StyleCard
              key={style.id}
              style={style}
              isSelected={selectedStyle?.id === style.id}
              onSelect={setSelectedStyle}
            />
          ))}
        </div>
      </div>
    </aside>
  )
}