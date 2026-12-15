// Shared by the 3D reconstruction and the diagram. These are example
// connections and coefficients, independent of the original trained model.
export const rows = [Array<number>(8).fill(8), Array<number>(8).fill(8), [5, 6, 7, 5, 6, 7, 5, 5], [9, 8, 9]]
export const layerSizes = rows.map((layer) => layer.reduce((sum, n) => sum + n, 0))

export const connections = layerSizes.map((count, l) =>
  Array.from({ length: count }, (_, i) => {
    if (!l) return []
    const prev = layerSizes[l - 1]
    const center = Math.round((i * (prev - 1)) / (count - 1))
    return [center, (center + 5 + (i % 3)) % prev, (center + prev - 9 + (i % 5)) % prev]
  }),
)

export function mix(input: number[]) {
  const signals = [input]
  for (let l = 1; l <= 2; l++)
    signals.push(
      connections[l].map(([a, b, c]) => {
        const prev = signals[l - 1]
        return 0.55 * prev[a] + 0.28 * prev[b] + 0.17 * prev[c]
      }),
    )
  return signals
}

export function typeLetter(ctx: CanvasRenderingContext2D, letter: string) {
  ctx.fillStyle = '#fff'
  ctx.font = 'bold 270px Arial'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(letter, 256, 174)
}

// Area coverage preserves thin strokes that point sampling can miss.
export function sampleInk(ctx: CanvasRenderingContext2D) {
  const { width, height } = ctx.canvas
  const pixels = ctx.getImageData(0, 0, width, height).data
  const coverage = new Float64Array(64),
    counts = new Uint32Array(64)
  for (let y = 0; y < height; y++) {
    const row = Math.floor((y * 8) / height) * 8
    for (let x = 0; x < width; x++) {
      const cell = row + Math.floor((x * 8) / width)
      coverage[cell] += pixels[(y * width + x) * 4] / 255
      counts[cell]++
    }
  }
  return Array.from(coverage, (sum, i) => Math.min(1, (sum / counts[i]) * 5))
}
