import Monogram from './Monogram'

/** Round personal seal: your monogram inside a ring that opens at four points and turns slowly. */
export default function Seal({ className = '' }) {
  return (
    <div aria-hidden="true" className={`relative grid place-items-center ${className}`}>
      <svg viewBox="0 0 160 160" fill="none" className="absolute inset-0 h-full w-full">
        <circle cx="80" cy="80" r="76" fill="rgb(10 13 11 / .72)" />
        <circle cx="80" cy="80" r="64" stroke="#647d69" strokeOpacity=".55" />
        <g className="seal-turn" stroke="#a4c6a8">
          <circle cx="80" cy="80" r="76" pathLength="360" strokeWidth="3" strokeDasharray="78 12" strokeDashoffset="-6" />
        </g>
      </svg>
      <Monogram className="relative w-[46%] text-ink" />
    </div>
  )
}
