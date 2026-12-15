import { connections, rows, layerSizes } from '../enigmaSignal'
import * as T from 'three'

const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
export const layerZ = (layer: number) => 0.58 - layer * 0.68
export const layerTop = (layer: number) => 2.27 + layer * 0.44

/** Photo-based layout. Counts inside the sculpture and the wiring are illustrative. */
export function buildEnigma(
  root: T.Group,
  textures: Set<T.Texture>,
  pick: (mesh: T.Mesh, control: number, value: number) => void,
) {
  const frame = new T.MeshStandardMaterial({ color: '#373739', roughness: 0.35, metalness: 0.35 })
  const unit = new T.BoxGeometry()
  const frames = layerSizes.map(() => new T.Group())
  root.add(...frames)
  let parent: T.Group = root
  function bar(x: number, y: number, z: number, w: number, h: number, d: number) {
    const mesh = new T.Mesh(unit, frame)
    mesh.position.set(x, y, z)
    mesh.scale.set(w, h, d)
    mesh.receiveShadow = true
    parent.add(mesh)
  }
  bar(0, 0.47, -0.04, 2.06, 0.64, 3.18)
  bar(0, 0.795, -0.04, 2.1, 0.035, 3.21)
  const bulbs = new T.InstancedMesh(
    new T.SphereGeometry(0.063, 24, 16),
    new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.68 }),
    200,
  )
  const glow = document.createElement('canvas')
  glow.width = glow.height = 128
  const ctx = glow.getContext('2d')!
  const falloff = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  for (const [r, a] of [
    [0, 1],
    [0.19, 0.91],
    [0.23, 0.45],
    [0.32, 0.16],
    [0.58, 0.042],
    [1, 0],
  ]) {
    falloff.addColorStop(r, `rgba(255,255,255,${a})`)
  }
  ctx.fillStyle = falloff
  ctx.fillRect(0, 0, 128, 128)
  const map = new T.CanvasTexture(glow)
  textures.add(map)
  // Camera-facing light spill, batched in one draw without full-screen bloom.
  const halos = new T.InstancedMesh(
    new T.PlaneGeometry(0.57, 0.57),
    new T.MeshBasicMaterial({
      map,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }),
    200,
  )
  halos.frustumCulled = false
  root.add(bulbs, halos)
  const points: T.Vector3[][] = []
  const wires: number[] = []
  const labels = new T.Group()
  root.add(labels)
  const dummy = new T.Object3D()
  let index = 0
  layerSizes.forEach((count, layer) => {
    parent = frames[layer]
    const z = layerZ(layer),
      top = layerTop(layer)
    const height = top - 0.81 + (layer === 3 ? 0.19 : 0.1)
    for (const x of [-0.95, 0.95]) bar(x, 0.81 + height / 2, z - 0.05, 0.044, height, 0.045)
    points[layer] = []
    rows[layer].forEach((cols, row) => {
      const y = top - row * (layer === 3 ? 0.29 : 0.184)
      bar(0, y, z - 0.061, 1.9, 0.022, 0.022)
      for (let col = 0; col < cols; col++) {
        const i = points[layer].length
        const p = V((col - (cols - 1) / 2) * 0.199, y, z)
        points[layer].push(p)
        dummy.position.copy(p)
        dummy.updateMatrix()
        bulbs.setMatrixAt(index++, dummy.matrix)
        if (layer === 3) {
          const canvas = document.createElement('canvas')
          canvas.width = canvas.height = 128
          const c = canvas.getContext('2d')!
          c.font = '102px Georgia'
          c.textAlign = 'center'
          c.fillStyle = 'white'
          c.fillText(String.fromCharCode(65 + i), 64, 99)
          const map = new T.CanvasTexture(canvas)
          textures.add(map)
          const letter = new T.Mesh(
            new T.PlaneGeometry(0.14, 0.14),
            new T.MeshBasicMaterial({
              map,
              transparent: true,
              depthWrite: false,
              side: T.DoubleSide,
              toneMapped: false,
            }),
          )
          letter.position.copy(p).add(V(0, 0.128, 0))
          labels.add(letter)
          pick(letter, 0, i)
          const target = new T.Mesh(
            new T.SphereGeometry(0.075, 8, 6),
            new T.MeshBasicMaterial({ visible: false }),
          )
          target.position.copy(p)
          labels.add(target)
          pick(target, 0, i)
        }
      }
    })
    if (points[layer].length !== count) throw new Error('Invalid light layout')
  })
  // Use the same sparse connections for the strands and the illustrated signal.
  points.forEach((row, l) =>
    row.forEach((p, i) => {
      for (const j of connections[l][i]) wires.push(...p.toArray(), ...points[l - 1][j].toArray())
    }),
  )
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(wires, 3))
  const strands = new T.LineSegments(
    geo,
    new T.LineBasicMaterial({ color: '#dbdde3', transparent: true, opacity: 0.19, depthWrite: false }),
  )
  root.add(strands)
  bulbs.frustumCulled = false
  const color = new T.Color()
  const normal = new T.Vector3()
  const zero = V(0, 0, 0),
    one = V(1, 1, 1)
  const matrix = new T.Matrix4()
  return {
    light(camera: T.Camera, focus: number, signals: number[][], output: number | null, age: number) {
      let k = 0
      strands.visible = focus !== 1 && focus !== 3
      const start = layerSizes[1] * 6
      geo.setDrawRange(focus === 2 ? start : 0, focus === 2 ? layerSizes[2] * 6 : Infinity)
      labels.visible = focus !== 1 && focus !== 2
      points.forEach((row, l) => {
        const visible =
          focus === 1 ? l === 0 : focus === 2 ? l === 1 || l === 2 : focus === 3 ? l === 3 : true
        const gain = T.MathUtils.smoothstep(age, l * 0.2, l * 0.2 + 0.13)
        frames[l].visible = visible
        row.forEach((p, i) => {
          const level = gain * (l === 3 ? Number(i === output) : Math.pow(signals[l][i], l === 0 ? 1 : 1.65))
          bulbs.setMatrixAt(
            k,
            matrix.makeScale(visible ? 1 : 0, visible ? 1 : 0, visible ? 1 : 0).setPosition(p),
          )
          bulbs.setColorAt(k, color.setScalar(0.088 + level * 1.22))
          normal.subVectors(camera.position, p).setLength(0.065)
          dummy.position.copy(p).add(normal)
          halos.setMatrixAt(k, matrix.compose(dummy.position, camera.quaternion, visible ? one : zero))
          halos.setColorAt(k, color.setScalar(level * (l === 3 ? 1.9 : 0.76)))
          k++
        })
      })
      for (const mesh of [bulbs, halos]) {
        mesh.instanceMatrix.needsUpdate = true
        mesh.instanceColor!.needsUpdate = true
      }
    },
  }
}
