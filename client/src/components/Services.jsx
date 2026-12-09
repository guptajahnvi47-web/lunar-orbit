import { useEffect, useState } from 'react';
import { getServices } from '../api.js';
import { FALLBACK_SERVICES } from '../data/services.js';

const MARKETING = ['Advertising', 'Market research', 'Marketing strategy'];

export default function Services() {
  const [services, setServices] = useState(FALLBACK_SERVICES);

  // Cards render at once from bundled data, then swap to what MongoDB returns.
  useEffect(() => {
    let live = true;
    getServices()
      .then((data) => {
        if (live && Array.isArray(data) && data.length) setServices(data);
      })
      .catch(() => {
        /* keep the bundled copy */
      });
    return () => {
      live = false;
    };
  }, []);

  return (
    <section id="services" className="sec">
      <div className="wrap">
        <p className="eyebrow">Stage 03 · Services</p>
        <h2>Technology, operations and talent in one engagement.</h2>
        <p className="sub">End-to-end solutions for startups and enterprises, delivered remotely or in person.</p>
        <div className="cards">
          {services.map((s) => (
            <article className="card" key={s.slug} style={{ '--c': s.color }}>
              <span className="tag">{s.pillar}</span>
              <h3>{s.title}</h3>
              <ul>
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {s.tags && s.tags.length > 0 && (
                <div className="chips" aria-label="Industries">
                  {s.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
        <div className="band">
          <b>Marketing services</b>
          <ul>
            {MARKETING.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <p>Remote or in person (Miami, FL) · Contact for pricing</p>
        </div>
      </div>
    </section>
  );
}
