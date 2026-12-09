const REASONS = [
  { title: 'A one-stop partner', text: 'People, Platforms and Process handled together, from product builds to payroll.' },
  { title: 'Strong in India and the U.S.', text: 'Multiple development hubs and an established presence in both markets.' },
  { title: 'Rapid response, clear communication', text: 'Client-first solutions with transparent updates at every stage.' },
  { title: 'A proven track record', text: 'Successful projects for startups and enterprises alike.' }
];

const FACTS = [
  ['Founded', '2023'],
  ['Status', 'Government-registered'],
  ['Verification', 'E-Verified'],
  ['Markets', 'India and U.S.']
];

function Check() {
  return (
    <svg viewBox="0 0 34 34" aria-hidden="true">
      <circle cx="17" cy="17" r="15" fill="none" stroke="#f4b81d" strokeWidth="1.5" />
      <path d="M10 17.5l5 5 9-11" fill="none" stroke="#f4b81d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Why() {
  return (
    <section id="why" className="sec">
      <div className="wrap">
        <p className="eyebrow">Stage 04 · Why Lunar Orbit</p>
        <h2>Teams that want a steady crew choose us.</h2>
        <div className="grid">
          <ul className="checks">
            {REASONS.map((r) => (
              <li key={r.title}>
                <Check />
                <div>
                  <b>{r.title}</b>
                  <span>{r.text}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="big">
            <b>300+</b>
            <p>dedicated professionals</p>
            <small>At the forefront of talent and technology services.</small>
            <dl>
              {FACTS.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
