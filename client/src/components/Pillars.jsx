const PILLARS = [
  { c: '#4aa3ff', name: 'Platforms', text: 'Software and IT consulting, built and integrated fast.' },
  { c: '#f4b81d', name: 'Process', text: 'Payroll, accounting, tax and audit-ready documentation.' },
  { c: '#ffe7a1', name: 'People', text: 'Training, upskilling, HR and career development.' }
];

const ORBITS = [
  { r: 88, cx: 288, color: '#4aa3ff', period: '13s', delay: '0s' },
  { r: 134, cx: 334, color: '#f4b81d', period: '21s', delay: '-8s' },
  { r: 180, cx: 380, color: '#ffe7a1', period: '33s', delay: '-19s' }
];

export default function Pillars() {
  return (
    <section id="pillars" className="sec">
      <div className="wrap grid">
        <div>
          <p className="eyebrow">Stage 02 · Three orbits</p>
          <h2>One partner for People, Platforms and Process.</h2>
          <p className="sub">
            Whether you are a business looking for expert support or a candidate pursuing a full-time role, Lunar Orbit
            is your launchpad. Everything we do sits in one of three orbits around your goals.
          </p>
          <ul className="legend">
            {PILLARS.map((p) => (
              <li key={p.name} style={{ '--c': p.c }}>
                <div>
                  <b>{p.name}</b>
                  <span>{p.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <svg
          className="orbit"
          viewBox="0 0 400 400"
          role="img"
          aria-label="Three orbits around the Lunar Orbit moon: Platforms, Process and People"
        >
          <defs>
            <radialGradient id="halo">
              <stop offset="0" stopColor="#f4b81d" stopOpacity=".28" />
              <stop offset="1" stopColor="#f4b81d" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="200" cy="200" r="190" fill="url(#halo)" />
          {ORBITS.map((o) => (
            <circle key={o.r} className="ring" cx="200" cy="200" r={o.r} />
          ))}
          {ORBITS.map((o) => (
            <g key={o.color} className="spin" style={{ '--p': o.period, animationDelay: o.delay }}>
              <circle cx={o.cx} cy="200" r="8" fill={o.color} color={o.color} />
            </g>
          ))}
          <image href="/moon.webp" x="148" y="163" width="104" height="74" />
        </svg>
      </div>
    </section>
  );
}
