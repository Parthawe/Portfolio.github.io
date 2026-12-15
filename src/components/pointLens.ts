// An invented luminous source and sky. Generate once, then sample at the
// source-plane position for each image pixel, including the secondary image.
function sourcePlane() {
  const sky = document.createElement('canvas')
  sky.width = sky.height = 2048
  const c = sky.getContext('2d')!
  c.fillStyle = '#05070b'
  c.fillRect(0, 0, 2048, 2048)
  let seed = 537
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  function cloud(x: number, y: number, r: number, color: string) {
    const g = c.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, color)
    g.addColorStop(1, 'transparent')
    c.fillStyle = g
    c.fillRect(x - r, y - r, 2 * r, 2 * r)
  }
  c.globalCompositeOperation = 'lighter'
  for (let i = 0; i < 2600; i++) {
    const x = random() * 2048
    const y = 1024 + (x - 1024) * 0.34 + (random() + random() + random() - 1.5) * 330
    cloud(x, y, random() * 82 + 2, 'rgba(40,61,89,.052)')
  }
  for (let i = 0; i < 28000; i++) {
    const x = random() * 2048,
      y = random() * 2048
    const power = Math.pow(random(), 10)
    if (power > 0.82) cloud(x, y, 6 + power * 5, 'rgba(132,176,237,.24)')
    c.fillStyle = `rgba(203,219,245,${0.2 + power * 0.77})`
    c.beginPath()
    c.arc(x, y, 0.48 + power * 0.89, 0, Math.PI * 2)
    c.fill()
  }
  c.translate(1024, 1024)
  c.rotate(-0.45)
  c.scale(1, 0.64)
  cloud(0, 0, 125, '#411e0e')
  cloud(0, 0, 50, '#f58b3d')
  for (let i = 0; i < 21000; i++) {
    const r = random() ** 2 * 96
    const a = r * 0.085 + Math.PI * (i % 2) + (random() + random() - 1) * 1.54
    c.fillStyle = `rgba(255,196,122,${0.12 * (1 - r / 96)})`
    c.fillRect(r * Math.cos(a), r * Math.sin(a), 1.6, 1.6)
  }
  cloud(0, 0, 16, '#ffdfa7')
  return c.getImageData(0, 0, 2048, 2048).data
}

export function pointLens(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!
  let sky: Uint8ClampedArray | undefined
  let frame: ImageData | undefined
  let previous = ''
  return (x: number, y: number, mass: number) => {
    const scale = Math.min(devicePixelRatio, 1440 / canvas.clientWidth)
    const w = Math.round(canvas.clientWidth * scale),
      h = Math.round(canvas.clientHeight * scale)
    const state = [w, h, x, y, mass].join()
    if (!w || !h || previous === state) return
    previous = state
    sky ??= sourcePlane()
    if (!frame || frame.width !== w || frame.height !== h) {
      canvas.width = w
      canvas.height = h
      frame = ctx.createImageData(w, h)
    }
    // Thin point lens: beta = theta - theta_E² theta / |theta|².
    // Distances are fixed and mass is relative. No horizon or disk is assumed.
    const pixels = frame.data
    const radius2 = (h * h * 0.118 * mass) / 100
    const sourceScale = 920 / w
    for (let j = 0, k = 0; j < h; j++) {
      const dy = j - y * h
      for (let i = 0; i < w; i++, k += 4) {
        const dx = i - x * w
        const deflection = radius2 / Math.max(0.001, dx * dx + dy * dy)
        const u = 1024 + (i - w / 2 - dx * deflection) * sourceScale
        const v = 1024 + (j - h / 2 - dy * deflection) * sourceScale
        const a = Math.floor(u),
          b = Math.floor(v)
        pixels[k + 3] = 255
        if (a < 0 || b < 0 || a >= 2047 || b >= 2047) {
          pixels[k] = 5
          pixels[k + 1] = 7
          pixels[k + 2] = 11
          continue
        }
        const fx = u - a,
          fy = v - b
        for (let channel = 0; channel < 3; channel++) {
          const p = (b * 2048 + a) * 4 + channel
          const upper = sky[p] * (1 - fx) + sky[p + 4] * fx
          const lower = sky[p + 8192] * (1 - fx) + sky[p + 8196] * fx
          pixels[k + channel] = upper * (1 - fy) + lower * fy
        }
      }
    }
    ctx.putImageData(frame, 0, 0)
  }
}
