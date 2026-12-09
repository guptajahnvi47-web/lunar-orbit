export const STAGES = [
  { id: '#home', name: '01 Departure', label: 'Departure' },
  { id: '#pillars', name: '02 Three orbits', label: '02 THREE ORBITS' },
  { id: '#services', name: '03 Services', label: '03 SERVICES' },
  { id: '#why', name: '04 Why us', label: '04 WHY US' },
  { id: '#contact', name: '05 Landing', label: '05 LANDING' }
];

const RAIL_LABELS = ['Departure', 'Three orbits', 'Services', 'Why Lunar Orbit', 'Landing and contact'];

export default function FlightHud({ alt, stage }) {
  return (
    <>
      <aside className="hud" aria-hidden="true">
        <small>
          FLIGHT LOG
          <br />
          driven by scroll
        </small>
        <span>STAGE</span>
        <b>{STAGES[stage].name}</b>
        <span>ALTITUDE</span>
        <b>{alt}</b>
      </aside>
      <nav className="rail" aria-label="Sections">
        {STAGES.map((s, i) => (
          <a key={s.id} href={s.id} aria-label={RAIL_LABELS[i]} className={i === stage ? 'on' : undefined}>
            <span>{i === 0 ? '01 DEPARTURE' : s.label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
