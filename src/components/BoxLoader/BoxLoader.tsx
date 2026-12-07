import type { CSSProperties } from 'react'
import styles from './BoxLoader.module.css'

type Props = {
  /** Width and height of the loader in pixels. */
  size?: number
  label?: string
  /** Freeze the animation at a point in the cycle (0 to 1), for design review. */
  frozenAt?: number
}

/*
 * A T-shaped cube net. Each face is a child of the face it hinges on,
 * so folding a parent carries its children with it.
 *
 *   [left][base][right]
 *         [front]
 *         [lid]
 *         [back]
 */
export function BoxLoader({ size = 160, label = 'Loading', frozenAt }: Props) {
  const style = {
    '--face': `${size / 4.5}px`,
    width: size,
    height: size,
    ...(frozenAt !== undefined && { '--delay': `${-frozenAt * 3.6}s`, '--play': 'paused' }),
  } as CSSProperties

  return (
    <div className={styles.loader} style={style} role="status" aria-label={label}>
      <div className={styles.view}>
        <div className={`${styles.face} ${styles.base}`}>
          <div className={`${styles.face} ${styles.left}`} />
          <div className={`${styles.face} ${styles.right}`} />
          <div className={`${styles.face} ${styles.front}`}>
            <div className={`${styles.face} ${styles.lid}`}>
              <div className={`${styles.face} ${styles.back}`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
