import { useState } from 'react'
import styles from './Chart.module.css'

export type Point = { label: string; value: number }
type Props = { title: string; data: Point[]; type?: 'bar' | 'line'; format?: (value: number) => string }

const W = 360
const H = 220
const PAD = { top: 12, right: 8, bottom: 24, left: 48 }

/** Rounds up to a round multiple of a power of ten, for a tidy axis. */
function niceMax(value: number) {
  if (value <= 0) return 1
  const power = 10 ** Math.floor(Math.log10(value))
  return [1, 2, 3, 4, 5, 6, 8, 10].map((m) => m * power).find((m) => m >= value)!
}

/** Single-series chart: the title names the series, so there is no legend. */
export function Chart({ title, data, type = 'bar', format = String }: Props) {
  const [hover, setHover] = useState<number | null>(null)
  const max = niceMax(Math.max(0, ...data.map((d) => d.value)))
  const plotW = W - PAD.left - PAD.right
  const plotH = H - PAD.top - PAD.bottom
  const band = plotW / Math.max(1, data.length)
  const x = (i: number) => PAD.left + band * i + band / 2
  const y = (v: number) => PAD.top + plotH - (v / max) * plotH
  const barW = Math.min(32, band - 2)
  const base = PAD.top + plotH

  return (
    <figure className={styles.figure}>
      <figcaption>{title}</figcaption>
      <div className={styles.plot} onMouseLeave={() => setHover(null)}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title}>
          {[0, 0.5, 1].map((t) => (
            <g key={t}>
              <line x1={PAD.left} x2={W - PAD.right} y1={y(max * t)} y2={y(max * t)} className={styles.grid} />
              <text x={PAD.left - 6} y={y(max * t) + 4} textAnchor="end">{format(max * t)}</text>
            </g>
          ))}
          {type === 'bar' && data.map((d, i) => {
            const left = x(i) - barW / 2
            const r = Math.min(4, base - y(d.value))
            return (
              <path
                key={d.label}
                className={styles.bar}
                opacity={hover === null || hover === i ? 1 : 0.5}
                d={`M${left} ${base}V${y(d.value) + r}q0 ${-r} ${r} ${-r}h${barW - 2 * r}q${r} 0 ${r} ${r}V${base}Z`}
              />
            )
          })}
          {type === 'line' && (
            <>
              <polyline className={styles.line} points={data.map((d, i) => `${x(i)},${y(d.value)}`).join(' ')} />
              {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={PAD.top} y2={base} className={styles.grid} />}
              {data.map((d, i) => <circle key={d.label} cx={x(i)} cy={y(d.value)} r={hover === i ? 6 : 4} className={styles.dot} />)}
            </>
          )}
          {data.map((d, i) => (
            <g key={d.label}>
              <text x={x(i)} y={H - 6} textAnchor="middle">{d.label}</text>
              <rect x={PAD.left + band * i} y={PAD.top} width={band} height={plotH} fill="transparent" onMouseEnter={() => setHover(i)} />
            </g>
          ))}
        </svg>
        {hover !== null && data[hover] && (
          <div className={styles.tooltip} style={{ left: `${(x(hover) / W) * 100}%`, top: `${(y(data[hover].value) / H) * 100}%` }}>
            {data[hover].label}: <strong>{format(data[hover].value)}</strong>
          </div>
        )}
      </div>
      <details className={styles.details}>
        <summary>View as table</summary>
        <table>
          <tbody>
            {data.map((d) => <tr key={d.label}><th scope="row">{d.label}</th><td>{format(d.value)}</td></tr>)}
          </tbody>
        </table>
      </details>
    </figure>
  )
}
