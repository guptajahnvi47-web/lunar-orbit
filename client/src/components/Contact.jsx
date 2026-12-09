import { useState } from 'react';
import ContactForm from './ContactForm.jsx';

const PHONE_DISPLAY = '+1 442 233 2280';
const PHONE_RAW = '+14422332280';

export default function Contact() {
  const [copyLabel, setCopyLabel] = useState('Copy number');

  async function copy() {
    try {
      await navigator.clipboard.writeText(PHONE_RAW);
      setCopyLabel('Copied');
    } catch {
      setCopyLabel('Select the number');
    }
    setTimeout(() => setCopyLabel('Copy number'), 1800);
  }

  return (
    <section id="contact">
      <div className="wrap">
        <p className="eyebrow">Stage 05 · Landing</p>
        <h2>Ready for liftoff?</h2>
        <p className="sub">
          Tell us what you are building or which support you need. We work remotely or in person, and quote pricing on
          request.
        </p>
        <div className="contact-grid">
          <dl className="contact-card">
            <div className="row">
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${PHONE_RAW}`}>{PHONE_DISPLAY}</a>
              </dd>
              <button className="copy-btn" type="button" onClick={copy}>
                {copyLabel}
              </button>
            </div>
            <div className="row">
              <dt>Website</dt>
              <dd>
                <a href="https://www.lunarorbitinc.com" rel="noopener">
                  www.lunarorbitinc.com
                </a>
              </dd>
            </div>
            <div className="row">
              <dt>LinkedIn</dt>
              <dd>
                <a href="https://www.linkedin.com/company/lunar-orbit-consultancy/" rel="noopener">
                  Lunar Orbit Consultancy
                </a>
              </dd>
            </div>
            <div className="row">
              <dt>Location</dt>
              <dd>Miami, Florida · Remote or in person</dd>
            </div>
          </dl>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
