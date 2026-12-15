// Keep the reviewed source in public/ unmodified. The production copy uses
// two-pass x264 at 426 kb/s, 1280×720, faststart and the original AAC stream.
import { createHash } from 'node:crypto'
import { copyFileSync, readFileSync } from 'node:fs'

const source = 'public/Assets/films/jugalbandi.mp4'
const hash = createHash('sha256').update(readFileSync(source)).digest('hex')
if (hash !== '33ddda52b607eafa738f405f422b4bdce9cb45f2ce0554ab619cbdb8dd943a26') {
  throw new Error('Jugalbandi source changed. Re-encode media/web/jugalbandi.mp4 and verify its caption timing before updating the source hash.')
}
copyFileSync('media/web/jugalbandi.mp4', 'dist/Assets/films/jugalbandi.mp4')
