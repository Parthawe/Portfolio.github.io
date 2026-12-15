import { useEffect, useRef, useState } from 'react'
import { usePrefersReduced } from '../hooks/usePrefersReduced'
import { observeVisible } from '../utils/visibleActivity'
import DrawingPad from './DrawingPad'
import { mix, rows, sampleInk, typeLetter } from './enigmaSignal'
import './enigma-signal.css'

function example(letter: string) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 326
  const ctx = canvas.getContext('2d')!
  typeLetter(ctx, letter)
  return mix(sampleInk(ctx))
}

const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const names = ['Input', 'First mix', 'Second mix', 'Output']

/** A keyboard and handwriting study that runs without a WebGL context. */
export default function EnigmaInteractive() {
  const host = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReduced()
  const [auto, setAuto] = useState(!reduced)
  const [letter, setLetter] = useState('F')
  const [signals, setSignals] = useState(() => example('F'))
  const [drawing, setDrawing] = useState(false)
  const [padVersion, resetPad] = useState(0)

  function show(next: string) {
    if (drawing) resetPad((v) => v + 1)
    setLetter(next)
    setDrawing(false)
    setSignals(example(next))
  }

  useEffect(() => {
    if (reduced) setAuto(false)
    if (reduced || !auto) return
    let index = letters.indexOf(letter)
    let timer = 0
    const stop = observeVisible(host.current!, (visible) => {
      clearInterval(timer)
      if (visible) timer = window.setInterval(() => show(letters[++index % 26]), 5000)
    })
    return () => {
      stop()
      clearInterval(timer)
    }
  }, [auto, reduced, letter])

  return (
    <div className="enigma-diagram" ref={host}>
      <div
        className="enigma-diagram-layers"
        role="img"
        aria-label={`Input and two illustrative mixing layers. ${letter ? 'Output ' + letter : 'Waiting for a label'}`}
      >
        {rows.map((layer, l) => {
          let index = 0
          return (
            <figure key={names[l]}>
              <figcaption>
                {l + 1} · {names[l]}
              </figcaption>
              <svg viewBox="0 0 100 100" aria-hidden="true">
                {layer.map((count, row) =>
                  Array.from({ length: count }, (_, col) => {
                    const i = index++
                    const x = 50 + (col - (count - 1) / 2) * (l === 3 ? 10.8 : 12)
                    const y = l === 3 ? 25 + row * 27 : 8 + row * 12
                    if (l === 3) {
                      const active = letters[i] === letter
                      return (
                        <g key={i}>
                          {active && <circle cx={x} cy={y} r="6" fill="white" />}
                          <text
                            x={x}
                            y={y + 2.8}
                            fontSize="8"
                            textAnchor="middle"
                            fill={active ? 'black' : '#aaa'}
                          >
                            {letters[i]}
                          </text>
                        </g>
                      )
                    }
                    return (
                      <circle
                        key={i}
                        cx={x}
                        cy={y}
                        r="4.3"
                        fill="white"
                        opacity={0.16 + 0.84 * signals[l][i]}
                      />
                    )
                  }),
                )}
              </svg>
            </figure>
          )
        })}
      </div>
      <div className="enigma-diagram-controls">
        <div>
          <p>
            Each middle light combines three signals from the previous layer. Brighter dots show stronger
            signals.
          </p>
          <p>
            Type a letter or draw one. The pad suggests letters by comparing shapes with templates. The final
            label comes from that match or your selection.
          </p>
          <div>
            <label>
              Type a letter{' '}
              <input
                type="text"
                value={drawing ? '' : letter}
                placeholder="A–Z"
                autoComplete="off"
                onFocus={(e) => {
                  setAuto(false)
                  e.target.select()
                }}
                onChange={(e) => {
                  const next = e.target.value
                    .toUpperCase()
                    .replace(/[^A-Z]/g, '')
                    .slice(-1)
                  setAuto(false)
                  show(next)
                }}
              />
            </label>
            {!reduced && (
              <button
                className="glass-action"
                aria-pressed={auto}
                onClick={() => {
                  if (!auto) show(letter || 'A')
                  setAuto(!auto)
                }}
              >
                {auto ? 'Pause examples' : 'Play examples'}
              </button>
            )}
          </div>
          <output>{letter ? `Output · ${letter}` : 'Waiting for a letter'}</output>
        </div>
        <div onPointerDown={() => setAuto(false)}>
          <DrawingPad
            key={padVersion}
            size={184}
            onRecognize={(next) => setLetter(next)}
            onInk={(ctx) => {
              setAuto(false)
              setDrawing(true)
              setLetter('')
              setSignals(mix(sampleInk(ctx)))
            }}
          />
        </div>
      </div>
    </div>
  )
}
