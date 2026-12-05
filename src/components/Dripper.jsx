/** A single-line pour-over: drops fall, the carafe fills, steam curls. Pure SVG + CSS. */
export default function Dripper() {
  return (
    <svg className="dripper" viewBox="0 0 240 360" role="img" aria-label="A pour-over dripper filling a glass carafe, drop by drop">
      <defs>
        <clipPath id="carafe-clip">
          <path d="M70 230h100l12 100a8 8 0 0 1-8 9H66a8 8 0 0 1-8-9z" />
        </clipPath>
      </defs>
      {/* kettle stream */}
      <path className="stream" d="M120 10v70" />
      {/* cone */}
      <path className="line" d="M40 90h160l-40 100h-80z" />
      <path className="line faint" d="M62 90l30 100M178 90l-30 100" />
      <path className="line" d="M92 190h56v14H92z" />
      {/* drops */}
      <circle className="drop d1" cx="120" cy="212" r="2.6" />
      <circle className="drop d2" cx="120" cy="212" r="2.6" />
      <circle className="drop d3" cx="120" cy="212" r="2.6" />
      {/* carafe */}
      <path className="line" d="M70 230h100l12 100a8 8 0 0 1-8 9H66a8 8 0 0 1-8-9z" />
      <g clipPath="url(#carafe-clip)">
        <rect className="fill" x="50" y="340" width="140" height="120" />
      </g>
      {/* steam */}
      <path className="wisp w1" d="M108 62c-10-14 10-22 0-38" />
      <path className="wisp w2" d="M134 66c10-14-10-22 0-38" />
    </svg>
  )
}
