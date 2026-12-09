const LINKS = [
  { href: '#home', label: 'Home', stages: [0] },
  { href: '#services', label: 'Services', stages: [2] },
  { href: '#why', label: 'Why us', stages: [3] },
  { href: '#contact', label: 'Contact', stages: [4] }
];

export default function Header({ stage }) {
  return (
    <header className="top">
      <div className="in">
        <a className="brand" href="#home" aria-label="Lunar Orbit Consultancy, home">
          <img src="/moon.webp" alt="" width="48" height="34" />
          <span>
            <b>LUNAR ORBIT</b>
            <i>CONSULTANCY</i>
          </span>
        </a>
        <nav className="links" aria-label="Main">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className={l.stages.includes(stage) ? 'on' : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="btn gold" href="#contact">
          Request services
        </a>
      </div>
    </header>
  );
}
