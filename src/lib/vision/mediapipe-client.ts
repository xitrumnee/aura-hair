import {
  FaceLandmarker,
  FaceLandmarkerOptions,
  FaceLandmarkerResult,
} from '@mediapipe/tasks-vision'

export class MediaPipeClient {
  private landmarker: FaceLandmarker | null = null
  private videoElement: HTMLVideoElement | null = null
  private canvasElement: HTMLCanvasElement | null = null
  private isInitialized = false
  private lastResult: FaceLandmarkerResult | null = null
  private resolution: { width: number; height: number } = { width: 640, height: 480 }

  constructor() {
    this.initialize = this.initialize.bind(this)
    this.processFrame = this.processFrame.bind(this)
  }

  async initialize(videoElement: HTMLVideoElement, canvasElement: HTMLCanvasElement) {
    this.videoElement = videoElement
    this.canvasElement = canvasElement

    const options: FaceLandmarkerOptions = {
      baseOptions: {
        modelAssetPath: '/assets/face_landmarker_v2_with_blendshapes.task',
        runningMode: 'video' as const,
        useMode: 'selfieblend',
      },
      runningMode: 'video' as const,
      minFaceDetectionConfidence: 0.5,
      minFacePresenceConfidence: 0.5,
      minTrackingConfidence: 0.5,
    }

    this.landmarker = await FaceLandmarker.createFromOptions(options)
    this.isInitialized = true
  }

  async processFrame(): Promise<FaceLandmarkerResult | null> {
    if (!this.landmarker || !this.videoElement || !this.canvasElement) {
      return null
    }

    // For video mode, we need to pass the timestamp in ms
    const timestampMs = Date.now()

    try {
      this.lastResult = await this.landmarker.detectForVideo(this.videoElement, timestampMs)
      return this.lastResult
    } catch (e) {
      console.error('MediaPipe processing error:', e)
      return null
    }
  }

  async captureAndProcess(): Promise<FaceLandmarkerResult | null> {
    if (!this.videoElement) return null

    const video = this.videoElement
    // Use video's natural dimensions if available
    this.resolution = {
      width: video.videoWidth || this.resolution.width,
      height: video.videoHeight || this.resolution.height,
    }

    return this.processFrame()
  }

  getLastResult(): FaceLandmarkerResult | null {
    return this.lastResult
  }

  isReady(): boolean {
    return this.isInitialized && !!this.landmarker
  }

  dispose() {
    this.landmarker = null
    this.videoElement = null
    this.canvasElement = null
    this.lastResult = null
    this.isInitialized = false
  }
}