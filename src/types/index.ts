export type FaceShape = 'Oval' | 'Round' | 'Square' | 'Heart' | 'Diamond' | 'Oblong'

export interface Landmark {
  x: number
  y: number
  z: number
}

export interface FaceMetrics {
  faceLength: number // forehead top to chin
  foreheadWidth: number
  cheekboneWidth: number
  jawWidth: number
  faceShape: FaceShape
  confidence: number
}

export interface FaceShapeAnalysis {
  faceShape: FaceShape
  foreheadToJawRatio: number
  confidence: number
  recommendedStyles: string[] // hairstyle ids
}

export interface CameraQuality {
  centered: boolean
  straight: boolean
  goodLighting: boolean
  score: number // 0-100
}

export interface TryOnAdjustments {
  colorIntensity: number // 0-1
  shine: number // 0-1
  volumeOffset: number // 0-1
  fitOffset: number // 0-1
}

export interface SavedLook {
  id: string
  createdAt: number
  imageDataUrl: string
  originalImageDataUrl: string
  hairstyleId: string
  hairstyleName: string
  faceShape: FaceShape
  colorId: string
  colorName: string
  adjustments: TryOnAdjustments
}

export interface RenderMode {
  type: 'preview' | 'hd'
}

export const DEFAULT_ADJUSTMENTS: TryOnAdjustments = {
  colorIntensity: 0.6,
  shine: 0.4,
  volumeOffset: 0.5,
  fitOffset: 0.5,
}