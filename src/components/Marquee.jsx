/** Endless strip of words. It pauses under the pointer. The same words appear as text in About. */
export default function Marquee({ items }) {
  const run = [...items, ...items]
  return (
    <div aria-hidden="true" className="marquee overflow-hidden border-y border-line bg-second py-5">
      <div className="marquee-track flex w-max">
        {[0, 1].map((half) => (
          <ul key={half} className="flex shrink-0">
            {run.map((t, i) => <li key={i} className="flex items-center font-display text-2xl font-semibold tracking-tight whitespace-nowrap uppercase md:text-[2rem]"><span className={i % 2 ? 'outlined' : 'text-ink'}>{t}</span><span className="mx-7 size-2 rotate-45 bg-accent md:mx-10" /></li>)}
          </ul>
        ))}
      </div>
    </div>
  )
}
