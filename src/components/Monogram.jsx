/** Your UR mark. The two letters share one stem. It takes the colour of the text around it. */
export default function Monogram({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 100 62" fill="none" stroke="currentColor" strokeWidth="10" strokeLinejoin="miter" aria-hidden="true" className={className} {...rest}>
      <path d="M7 5V44L18 55H48V5" />
      <path d="M58 10H82L92 18V27L82 35H58" />
      <path d="M72 35L91 60" />
    </svg>
  )
}
