import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useWebGLAvailable } from '../hooks/useWebGLAvailable'
import { useInView } from '../hooks/useInView'
import ExperienceBoundary from './ExperienceBoundary'
import PortfolioSlider from './PortfolioSlider'
import { safeCanvasEvents } from '../utils/canvasEvents'

type Mass = { x: number; z: number }
const edge = 3.5
const limit = 2.7
const clamp = (x: number) => Math.max(-limit, Math.min(limit, x))

// Smooth, bounded sag for a sheet held at its perimeter. Model units only.
function height(x: number, z: number, masses: Mass[]) {
  const sag = masses.reduce((sum, m) => sum + 0.54 / (0.52 + (x - m.x) ** 2 + (z - m.z) ** 2), 0)
  return -1.34 * Math.tanh(sag) * Math.min(1, edge - Math.abs(x), edge - Math.abs(z))
}

// Shade the deformed surface and filter the weave at grazing angles.
const vertexShader = `
  varying vec2 sheet;
  varying vec3 n;
  varying vec3 eye;
  varying float depth;
  void main(){
    sheet=uv*36.;
    n=normalize(normalMatrix*normal);
    depth=position.y;
    vec4 p=modelViewMatrix*vec4(position,1.);
    eye=-p.xyz;
    gl_Position=projectionMatrix*p;
  }`
const fragmentShader = `
  varying vec2 sheet;
  varying vec3 n;
  varying vec3 eye;
  varying float depth;
  void main(){
    vec2 line=abs(fract(sheet-.5)-.5)/max(fwidth(sheet),vec2(.001));
    float grid=1.-smoothstep(.02,1.05,min(line.x,line.y));
    vec3 N=normalize(n);
    vec3 L=normalize(vec3(-.6,.65,.4));
    float diffuse=max(0.,dot(N,L));
    float sheen=pow(max(0.,dot(N,normalize(L+normalize(eye)))),14.);
    vec3 cloth=mix(vec3(.009,.014,.024),vec3(.084,.125,.165),diffuse);
    float bend=smoothstep(.03,.94,-depth);
    vec3 thread=mix(vec3(.19,.47,.76),vec3(1.,.46,.11),bend);
    vec3 rgb=cloth*.35+vec3(.12,.18,.25)*sheen+grid*thread*(.55+.6*diffuse)+bend*bend*vec3(.65,.18,.02);
    gl_FragColor=vec4(rgb*max(.27,1.+depth*.69),1.);
    #include <colorspace_fragment>
  }`

function Fabric({ masses }: { masses: Mass[] }) {
  const { camera, size, invalidate } = useThree()
  useLayoutEffect(() => {
    camera.zoom = size.width / 8
    camera.updateProjectionMatrix()
    invalidate()
  }, [camera, size.width, invalidate])
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(7, 7, 100, 100)
    geo.rotateX(-Math.PI / 2)
    const p = geo.attributes.position
    for (let i = 0; i < p.count; i++) p.setY(i, height(p.getX(i), p.getZ(i), masses))
    geo.computeVertexNormals()
    return geo
  }, [masses])
  useEffect(() => () => geometry.dispose(), [geometry])
  return (
    <>
      <ambientLight intensity={0.72} />
      <directionalLight position={[-3, 5, 2]} intensity={3} />
      <directionalLight position={[2, 1, -2]} intensity={6} color="#b4cadd" />
      <mesh geometry={geometry}>
        <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} side={THREE.DoubleSide} />
      </mesh>
      {masses.map(({ x, z }, i) => (
        <mesh key={i} position={[x, height(x, z, masses) + 0.31, z]}>
          <sphereGeometry args={[0.34, 48, 32]} />
          <meshStandardMaterial color="#29292d" metalness={0.28} roughness={0.29} />
        </mesh>
      ))}
    </>
  )
}

// The same oblique projection drives both the drag handles and the SVG fallback.
const screenY = (z: number, h: number) => 0.55 * z - Math.sqrt(1 - 0.55 ** 2) * h
function Diagram({ masses }: { masses: Mass[] }) {
  return (
    <svg viewBox="-4 -2.35 8 4.7" aria-label="Deformed grid cross sections" role="img">
      {Array.from({ length: 50 }, (_, i) => {
        const fixed = (((i % 25) - 12) * 7) / 24
        const points = Array.from({ length: 73 }, (_, j) => {
          const variable = ((j - 36) * 7) / 72
          const [x, z] = i < 25 ? [variable, fixed] : [fixed, variable]
          return [x, screenY(z, height(x, z, masses))].join(',')
        })
        return <polyline key={i} points={points.join(' ')} fill="none" stroke="#c1d4e0" strokeWidth=".012" />
      })}
      {masses.map(({ x, z }, i) => (
        <circle
          key={i}
          cx={x}
          cy={screenY(z, height(x, z, masses) + 0.31)}
          r=".34"
          fill="#111"
          stroke="#cedde5"
          strokeWidth=".025"
        />
      ))}
    </svg>
  )
}

export default function SpacetimeFabricScene() {
  const [host, visible] = useInView()
  const webgl = useWebGLAvailable()
  const [lost, setLost] = useState(false)
  const [masses, setMasses] = useState<Mass[]>([{ x: 0, z: 0 }])
  const [selected, select] = useState(0)
  const drag = useRef<{ id: number; x: number; z: number } | null>(null)
  const move = (x: number, z: number) =>
    setMasses((prev) => prev.map((m, i) => (i === selected ? { x: clamp(x), z: clamp(z) } : m)))
  const add = (x: number, z: number) => {
    if (masses.length >= 3) return
    select(masses.length)
    setMasses([...masses, { x: clamp(x), z: clamp(z) }])
  }
  const remove = (i: number) => {
    if (masses.length > 1) {
      setMasses(masses.filter((_, j) => i !== j))
      select(0)
    }
  }
  const xy = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect()
    return [
      ((e.clientX - r.left - r.width / 2) * 8) / r.width,
      ((e.clientY - r.top - r.height / 2) * 8) / r.width,
    ]
  }
  const fallback = <Diagram masses={masses} />
  const current = masses[selected]
  return (
    <div className="bh-study">
      <div
        className="bh-fabric"
        ref={host}
        role="img"
        aria-label="Drag a mass or tap the grid to add up to three masses."
        onPointerDown={(e) => {
          if (drag.current || e.button !== 0) return
          const [x, y] = xy(e)
          const index = masses.findIndex(
            (m) => Math.hypot(m.x - x, screenY(m.z, height(m.x, m.z, masses) + 0.31) - y) < 0.5,
          )
          if (index < 0) {
            if (Math.abs(x) < edge && Math.abs(y) < edge * 0.55) add(x, y / 0.55)
            return
          }
          select(index)
          drag.current = { id: e.pointerId, x: x - masses[index].x, z: y / 0.55 - masses[index].z }
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          const d = drag.current
          if (!d || d.id !== e.pointerId) return
          const [x, y] = xy(e)
          move(x - d.x, y / 0.55 - d.z)
        }}
        onLostPointerCapture={() => {
          drag.current = null
        }}
        onDoubleClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          const x = ((e.clientX - rect.left - rect.width / 2) * 8) / rect.width
          const y = ((e.clientY - rect.top - rect.height / 2) * 8) / rect.width
          const index = masses.findIndex(
            (m) => Math.hypot(m.x - x, screenY(m.z, height(m.x, m.z, masses) + 0.31) - y) < 0.5,
          )
          if (index !== -1) remove(index)
        }}
      >
        {webgl && !lost && visible ? (
          <ExperienceBoundary fallback={fallback}>
            <Canvas
              orthographic
              events={safeCanvasEvents}
              frameloop="demand"
              dpr={[1, 1.5]}
              camera={{ position: [0, 5.5, Math.sqrt(100 - 5.5 ** 2)] }}
              onCreated={({ gl }) =>
                gl.domElement.addEventListener('webglcontextlost', () => setLost(true), { once: true })
              }
            >
              <Fabric masses={masses} />
            </Canvas>
          </ExperienceBoundary>
        ) : (
          fallback
        )}
      </div>
      <div className="bh-tools">
        <label>
          Mass {selected + 1} position{' '}
          <PortfolioSlider
            aria-label="Horizontal mass position"
            min={-270}
            max={270}
            value={Math.round(current.x * 100)}
            onChange={(e) => move(+e.target.value / 100, current.z)}
          />
        </label>
        <button
          className="glass-action"
          disabled={masses.length === 3}
          onClick={() => add(masses.length === 1 ? -1.9 : 1.9, -0.8)}
        >
          Add mass
        </button>
        <button className="glass-action" disabled={masses.length === 1} onClick={() => remove(selected)}>
          Remove mass
        </button>
        <button
          className="glass-action"
          onClick={() => {
            select(0)
            setMasses([{ x: 0, z: 0 }])
          }}
        >
          Reset
        </button>
      </div>
    </div>
  )
}
