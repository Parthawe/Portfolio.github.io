import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { usePrefersReduced } from '../hooks/usePrefersReduced'
import { visibleAnimation } from '../utils/visibleActivity'
import ExperienceBoundary from './ExperienceBoundary'
import PortfolioSlider from './PortfolioSlider'
import { pointLens } from './pointLens'
import './black-hole.css'

const RoomScene = lazy(() => import('./physical-worlds/RoomScene'))

export function TimeDilation() {
  const host = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [failed, setFailed] = useState(false)
  const [distance, setDistance] = useState(65)
  const [playing, setPlaying] = useState(true)
  const [step, setStep] = useState(0)
  const [revision, setRevision] = useState(0)
  const reduced = usePrefersReduced()
  const [overhead, setOverhead] = useState(false)
  const rate = Math.round(15 + 0.85 * distance)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true)
          observer.disconnect()
        }
      },
      { rootMargin: '160px' },
    )
    observer.observe(host.current!)
    return () => observer.disconnect()
  }, [])
  const poster = (
    <img
      src="/Assets/Projects/black-hole-assets/time-trap.jpg"
      alt="Original clock apparatus with radial tracks"
      loading="lazy"
    />
  )
  return (
    <div className="bh-study">
      <div className="bh-clock" ref={host}>
        {near && !failed ? (
          <ExperienceBoundary onError={() => setFailed(true)}>
            <Suspense fallback={poster}>
              <RoomScene
                project="black-hole"
                dark={false}
                reduced={reduced}
                cameraView={overhead ? 2 : 0}
                focus={0}
                values={[0, distance, 0, playing ? 1 : 0, step]}
                revision={revision}
                resetVersion={0}
                onChange={(_, value) => setDistance(Math.round(value))}
                onReset={() => setDistance(65)}
                onFail={() => setFailed(true)}
              />
            </Suspense>
          </ExperienceBoundary>
        ) : (
          poster
        )}
      </div>
      <div className="bh-tools">
        <label>
          Clock distance{' '}
          <PortfolioSlider
            aria-label="Distance from black hole"
            min={0}
            max={100}
            value={distance}
            onChange={(e) => setDistance(+e.target.value)}
          />
        </label>
        <output>Right clock · {rate}% speed</output>
        {failed ? (
          <button className="glass-action" onClick={() => setFailed(false)}>
            Retry 3D
          </button>
        ) : (
          <>
            <button
              className="glass-action"
              aria-pressed={overhead}
              onClick={() => {
                setOverhead(!overhead)
                setRevision(revision + 1)
              }}
            >
              {overhead ? 'Front view' : 'View tracks'}
            </button>
            {reduced ? (
              <button className="glass-action" onClick={() => setStep(step + 1)}>
                Step clocks
              </button>
            ) : (
              <button className="glass-action" onClick={() => setPlaying(!playing)}>
                {playing ? 'Pause clocks' : 'Start clocks'}
              </button>
            )}
            <button
              className="glass-action"
              onClick={() => {
                setOverhead(false)
                setDistance(65)
                setRevision(revision + 1)
              }}
            >
              Reset view
            </button>
          </>
        )}
      </div>
      <div className="bh-ticks">
        {[100, rate].map((ticks, i) => (
          <div key={i}>
            <span>
              {i ? 'Moving clock' : 'Reference'} · {ticks} ticks
            </span>
            <div>
              <div style={{ width: ticks + '%' }} />
            </div>
          </div>
        ))}
      </div>
      {failed && (
        <p role="status">
          Showing the original photograph. Adjust the distance to compare clock rates for every 100 ticks on
          the left.
        </p>
      )}
    </div>
  )
}

export function GravLensing({ interactiveOnly = false }: { interactiveOnly?: boolean } = {}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [unlensed, compare] = useState(false)
  const [mass, setMass] = useState(60)
  const [position, setPosition] = useState([0.5, 0.5])
  const state = useRef({ position, mass })
  const wake = useRef<() => void>(undefined)
  useEffect(() => {
    const el = canvas.current!
    const render = pointLens(el)
    const loop = visibleAnimation(
      el,
      () => {
        const {
          position: [x, y],
          mass,
        } = state.current
        render(x, y, mass)
      },
      () => false,
    )
    wake.current = loop.wake
    return () => loop.dispose()
  }, [])
  useEffect(() => {
    state.current = { position, mass: unlensed ? 0 : mass }
    wake.current?.()
  }, [position, mass, unlensed])
  const move = (x: number, y: number) => setPosition([x, y].map((v) => Math.max(0.05, Math.min(0.95, v))))
  const center = () => setPosition([0.5, 0.5])
  const point = (e: React.PointerEvent) => {
    const rect = e.currentTarget.getBoundingClientRect()
    move((e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height)
  }
  return (
    <div className="bh-study">
      <div
        className="bh-sky"
        tabIndex={0}
        role="group"
        aria-label="Lens position. Use arrow keys to move. Home centers the lens."
        onKeyDown={(e) => {
          const moves: Record<string, number[]> = {
            ArrowLeft: [-0.03, 0],
            ArrowRight: [0.03, 0],
            ArrowUp: [0, -0.03],
            ArrowDown: [0, 0.03],
          }
          if (e.key === 'Home') {
            e.preventDefault()
            center()
          } else if (moves[e.key]) {
            e.preventDefault()
            const [dx, dy] = moves[e.key]
            move(position[0] + dx, position[1] + dy)
          }
        }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          point(e)
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) point(e)
        }}
      >
        <canvas
          ref={canvas}
          role="img"
          aria-label="A movable lens distorts the star field and a simulated galaxy."
        />
        <span aria-hidden="true" style={{ left: position[0] * 100 + '%', top: position[1] * 100 + '%' }}>
          {unlensed ? '' : '+'}
        </span>
      </div>
      <div className="bh-tools">
        <label>
          Relative mass{' '}
          <PortfolioSlider
            min={15}
            max={100}
            value={mass}
            aria-label="Black hole mass"
            className="black-hole-mass-slider"
            onChange={(e) => {
              compare(false)
              setMass(+e.target.value)
            }}
          />
        </label>
        <output>{unlensed ? 0 : mass}%</output>
        <button className="glass-action" aria-pressed={unlensed} onClick={() => compare(!unlensed)}>
          {unlensed ? 'Restore lens' : 'Show source'}
        </button>
        <button
          className="glass-action"
          onClick={() => {
            compare(false)
            center()
          }}
        >
          Align lens
        </button>
      </div>
      {!interactiveOnly && (
        <p>Drag the cross or use the arrow keys. Align the lens with the galaxy to bring the ring back.</p>
      )}
    </div>
  )
}

const stages = ['Inspiral', 'Merger', 'Ringdown']
const descriptions = [
  'Two black holes orbit each other. As they lose energy to gravitational waves, the orbit shrinks.',
  'The horizons join. The newly formed black hole is distorted.',
  'The remnant radiates away the distortion and settles into a stable shape.',
]

/** Raking light across a stylized relief, like the three physical tiles. */
export function BinaryMerger() {
  const [replay, restart] = useState(0)
  const [phase, setPhase] = useState(0)
  const reduced = usePrefersReduced()
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = canvas.current!,
      ctx = el.getContext('2d')!
    const size = 480
    const tile = ctx.createImageData(size, size)
    const heights = new Float32Array(size * size)
    const radius = new Float32Array(size * size)
    const angle = new Float32Array(size * size)
    for (let i = 0; i < radius.length; i++) {
      const x = (i % size) / size - 0.5,
        y = Math.floor(i / size) / size - 0.5
      radius[i] = Math.hypot(x, y)
      angle[i] = Math.atan2(y, x)
    }
    let previous = -100
    const activity = visibleAnimation(
      el,
      (time) => {
        if (time - previous < 45) return
        previous = time
        const t = reduced ? 0 : Math.min(4.4, time / 1000)
        const spread = phase === 0 ? 0.205 - 0.021 * t : 0
        const amp = phase === 2 ? 0.28 + 0.56 * Math.exp(-t) : 1
        for (let i = 0; i < radius.length; i++) {
          const r = radius[i],
            a = angle[i] - t * (phase === 0 ? 1.6 : 3)
          const wave = r * (phase === 0 ? 66 : 85) + (phase === 2 ? -5 * t : 2 * a)
          const d = r * r + spread * spread - 2 * r * spread * Math.abs(Math.cos(a))
          heights[i] =
            amp *
            Math.max(0, 1 - r * 2.06) ** 1.5 *
            (0.037 * Math.sin(wave + 0.2 * Math.sin(wave * 2)) * Math.min(1, r * 24) -
              0.21 * Math.exp(-d / (phase === 0 ? 0.0019 : 0.004)))
        }
        const pixels = tile.data
        for (let i = size; i < heights.length - size; i++) {
          const dx = (heights[i + 1] - heights[i - 1]) * 132,
            dy = (heights[i + size] - heights[i - size]) * 132
          const light = Math.max(0, (0.6 + dx + dy * 0.4) / Math.hypot(dx, dy, 1))
          const r = radius[i]
          const theta = angle[i] - t * (phase === 0 ? 1.6 : 3)
          const d = Math.sqrt(
            Math.max(0, r * r + spread * spread - 2 * r * spread * Math.abs(Math.cos(theta))),
          )
          const edge = d - (phase === 0 ? 0.048 : 0.074)
          const rim = Math.exp(-Math.abs(edge) * 140) * 220 + Math.exp(-Math.abs(edge) * 35) * 55
          const value = (light * 98 + Math.pow(light / 1.23, 10) * 168) * Math.max(0, 1 - r * 1.95)
          const shade = edge < 0 ? 0 : 1
          pixels[i * 4] = shade * (5 + value * 0.84 + rim)
          pixels[i * 4 + 1] = shade * (9 + value + rim * 0.64)
          pixels[i * 4 + 2] = shade * (16 + value * 1.24 + rim * 0.28)
          pixels[i * 4 + 3] = 255
        }
        ctx.putImageData(tile, 0, 0)
      },
      () => !reduced && previous < 4400,
    )
    return () => activity.dispose()
  }, [phase, reduced, replay])
  return (
    <div className="bh-relief">
      <canvas
        width="480"
        height="480"
        ref={canvas}
        role="img"
        aria-label={stages[phase] + ' relief illustration'}
      />
      <div>
        <div className="glass-segments" role="group" aria-label="Merger phase">
          {stages.map((s, i) => (
            <button key={s} aria-pressed={phase === i} onClick={() => setPhase(i)}>
              {s}
            </button>
          ))}
        </div>
        <p aria-live="polite">{descriptions[phase]}</p>
        {!reduced && (
          <button className="glass-action" onClick={() => restart(replay + 1)}>
            Replay stage
          </button>
        )}
      </div>
    </div>
  )
}

// Revolve a neck profile about its axis, then project it at the chosen elevation.
export function Wormhole() {
  const [tilt, setTilt] = useState(14)
  const [neck, setNeck] = useState(22)
  const angle = (tilt * Math.PI) / 180
  function point(t: number, a: number) {
    const r = neck + (180 - neck) * t * t
    const h = 68 * Math.tanh(2 * t)
    const scale = Math.min(1, 108 / (66 * Math.cos(angle) + 180 * Math.sin(angle)))
    return [210 + scale*r * Math.cos(a), 115 + scale*(-h * Math.cos(angle) + r * Math.sin(a) * Math.sin(angle))]
  }
  const sequence = (count: number, xy: (i: number) => number[]) =>
    Array.from({ length: count + 1 }, (_, i) => xy(i / count).join(',')).join(' ')
  return (
    <div className="bh-study">
      <svg
        className="bh-bridge"
        viewBox="0 0 420 230"
        role="img"
        aria-label="Two curved sheets joined at a hypothetical throat"
      >
        <defs>
          <radialGradient id="throat">
            <stop stopColor="#ffbb68" stopOpacity=".42" />
            <stop offset="1" stopColor="#170d05" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="thread" x2="0" y2="1">
            <stop stopColor="#80b9dd" />
            <stop offset=".5" stopColor="#ffce83" />
            <stop offset="1" stopColor="#80b9dd" />
          </linearGradient>
        </defs>
        <ellipse cx="210" cy="115" rx="100" ry="86" fill="url(#throat)" />
        {Array.from({ length: 96 }, (_, i) => (
          <polyline
            key={i}
            points={sequence(64, (f) => point(f * 2 - 1, (i * Math.PI) / 48))}
            stroke="url(#thread)"
            opacity={i < 48 ? 0.66 : 0.18}
          />
        ))}
        {Array.from({ length: 49 }, (_, i) => (
          <polyline
            key={i}
            points={sequence(120, (f) => point(i / 24 - 1, f * 2 * Math.PI))}
            stroke={Math.abs(i - 24) < 10 ? '#ffc47d' : '#b6d5ea'}
            opacity={i === 24 ? 1 : 0.48}
          />
        ))}
        <polyline stroke="#ffe0a1" strokeWidth="1.5" points={sequence(80, (f) => point(f * 2 - 1, 0.35))} />
        {[-1, 1].map((t) => (
          <circle key={t} cx={point(t, 0.35)[0]} cy={point(t, 0.35)[1]} r="3" fill="white" />
        ))}
      </svg>
      <div className="bh-tools">
        <label>
          Throat width{' '}
          <PortfolioSlider min={9} max={55} value={neck} onChange={(e) => setNeck(+e.target.value)} />
        </label>
        <label>
          Viewing angle{' '}
          <PortfolioSlider min={0} max={40} value={tilt} onChange={(e) => setTilt(+e.target.value)} />
        </label>
      </div>
      <p>Follow the gold line from one sheet to the other. Adjust the angle to see the opening edge-on.</p>
    </div>
  )
}
