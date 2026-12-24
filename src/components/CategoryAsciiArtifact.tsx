import '../styles/hero-artifacts.css'
import AsciiHeroImage from './AsciiHeroImage'
import { categoryModels } from './asciiCategoryModels'

export default function CategoryAsciiArtifact({ slug, fallbackImage, motionEnabled = true, traceStep, onReadyChange }: { slug: string; fallbackImage?: string; motionEnabled?: boolean; traceStep?: number; onReadyChange?: (ready: boolean) => void }) {
  return <div className="category-ascii-artifact">
    <AsciiHeroImage key={slug} src={fallbackImage} className="category-ascii-artifact__object" motionEnabled={motionEnabled} traceStep={traceStep} onReadyChange={onReadyChange} model={categoryModels[slug] || 'knot'} />
  </div>
}
