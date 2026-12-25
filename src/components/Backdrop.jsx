/** Picture behind a whole section. It stays still while the section scrolls over it, and fades out at both ends.
    large and small: the picture for computers and phones. fade: the section's own colour. className: where it starts. */
export default function Backdrop({ large, small, strength = 0.5, fade = 'var(--color-void)', className = 'top-0' }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 -z-20 ${className}`} style={{ '--fade': fade }}>
      <picture>
        <source media="(max-width: 640px)" srcSet={small} />
        <img src={large} alt="" loading="lazy" width="1920" height="1200" style={{ opacity: strength }} className="sticky top-0 block h-svh w-full object-cover" />
      </picture>
      <span className="absolute inset-x-0 top-0 h-[38rem] bg-[linear-gradient(to_bottom,var(--fade),color-mix(in_srgb,var(--fade)_62%,transparent)_52%,transparent)]" />
      <span className="absolute inset-x-0 bottom-0 h-[22rem] bg-[linear-gradient(to_top,var(--fade),transparent)]" />
    </div>
  )
}
