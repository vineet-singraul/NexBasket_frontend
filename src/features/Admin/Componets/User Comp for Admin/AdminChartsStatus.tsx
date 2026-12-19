import * as React from 'react'
import styles from '../../../../styles/Admin style/User.module.css'

const downloads = [120, 180, 150, 250, 210, 320, 280, 340, 300, 410, 380, 450]

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

const PAD = 8
const last = downloads.length - 1

const AdminChartsStatus = () => {
  const gid = React.useId().replace(/:/g, '')
  const chartRef = React.useRef<HTMLDivElement>(null)
  const [size, setSize] = React.useState({ w: 0, h: 0 })
  const [index, setIndex] = React.useState<number | null>(null)

  // chart ki real width/height naapna (full width + height ke liye)
  React.useEffect(() => {
    const el = chartRef.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      setSize({ w: el.clientWidth, h: el.clientHeight })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const { w, h } = size
  const max = Math.max(...downloads) * 1.12
  const x = (i: number) => PAD + (i * (w - 2 * PAD)) / last
  const y = (v: number) => h - PAD - (v / max) * (h - 2 * PAD - 10)

  const buildLine = () => {
    let d = ''
    downloads.forEach((v, i) => {
      if (i === 0) {
        d += `M${x(i)},${y(v)}`
      } else {
        const cx = (x(i - 1) + x(i)) / 2
        d += ` C${cx},${y(downloads[i - 1])} ${cx},${y(v)} ${x(i)},${y(v)}`
      }
    })
    return d
  }

  const linePath = w ? buildLine() : ''
  const areaPath = w ? `${linePath} L${x(last)},${h} L${x(0)},${h} Z` : ''

  const activeIndex = index ?? last
  const current = downloads[activeIndex]
  const previous = activeIndex > 0 ? downloads[activeIndex - 1] : null
  const change =
    previous !== null ? Math.round(((current - previous) / previous) * 100) : null

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = (e.clientX - rect.left - PAD) / (rect.width - 2 * PAD)
    const i = Math.round(ratio * last)
    setIndex(Math.max(0, Math.min(last, i)))
  }

  const tipLeft = index !== null ? Math.min(Math.max(x(index), 36), w - 36) : 0

  return (
    <div className={styles.root} aria-label="Monthly downloads">
      <div className={styles.card}>
        <div className={styles.header}>
          <p className={styles.label}>Monthly downloads</p>
          {change !== null && (
            <span className={change >= 0 ? styles.up : styles.down}>
              {change >= 0 ? '↑' : '↓'} {Math.abs(change)}%
            </span>
          )}
        </div>

        <div className={styles.value}>
          <span className={styles.number}>{current.toLocaleString()}</span>
          <span className={styles.month}>{months[activeIndex]}</span>
        </div>

        <div
          ref={chartRef}
          className={styles.chart}
          onPointerMove={handleMove}
          onPointerDown={handleMove}
          onPointerLeave={() => setIndex(null)}
        >
          {w > 0 && (
            <svg className={styles.svg} width={w} height={h}>
              <defs>
                <linearGradient id={`line${gid}`} x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="#7c5cff" />
                  <stop offset="100%" stopColor="#22b8e8" />
                </linearGradient>
                <linearGradient id={`area${gid}`} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#7c5cff" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#22b8e8" stopOpacity="0" />
                </linearGradient>
              </defs>

              {[0.25, 0.5, 0.75].map((f) => (
                <line
                  key={f}
                  className={styles.grid}
                  x1={0}
                  x2={w}
                  y1={h * f}
                  y2={h * f}
                />
              ))}

              <path className={styles.area} d={areaPath} fill={`url(#area${gid})`} />
              <path
                className={styles.line}
                d={linePath}
                stroke={`url(#line${gid})`}
                pathLength={1}
              />

              {index !== null && (
                <>
                  <line
                    className={styles.guide}
                    x1={x(index)}
                    x2={x(index)}
                    y1={0}
                    y2={h}
                  />
                  <circle
                    className={styles.dot}
                    cx={x(index)}
                    cy={y(downloads[index])}
                    r={6}
                  />
                </>
              )}
            </svg>
          )}

          {index !== null && w > 0 && (
            <div
              className={styles.tip}
              style={{ left: tipLeft, top: y(downloads[index]) }}
            >
              <span className={styles.tipValue}>
                {downloads[index].toLocaleString()}
              </span>
              <span className={styles.tipLabel}>{months[index].slice(0, 3)}</span>
            </div>
          )}
        </div>

        <div className={styles.axis}>
          <span>{months[0].slice(0, 3)}</span>
          <span>{months[last].slice(0, 3)}</span>
        </div>
      </div>
    </div>
  )
}

export default AdminChartsStatus