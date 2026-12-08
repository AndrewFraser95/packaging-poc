import styles from './Logo.module.css'

/** Placeholder mark until the real logo file is supplied. */
export function Logo({ name = "Flint CRS" }: { name?: string }) {
  return (
    <span className={styles.logo}>
      <span className={styles.mark} aria-hidden="true" />
      {name}
    </span>
  );
}
