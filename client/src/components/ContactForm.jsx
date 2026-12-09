import { useState } from 'react';
import { sendInquiry } from '../api.js';
import { INTERESTS } from '../data/services.js';

const EMPTY = { name: '', email: '', company: '', interest: INTERESTS[0], message: '', website: '' };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Same rules as the server so most mistakes are caught before a request is sent.
function check(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Enter your name.';
  if (!EMAIL.test(v.email.trim())) e.email = 'Enter a valid email address.';
  if (v.message.trim().length < 10) e.message = 'Tell us a little more (at least 10 characters).';
  if (v.message.length > 2000) e.message = 'Keep the message under 2000 characters.';
  return e;
}

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [failMsg, setFailMsg] = useState('');

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));

  async function submit(ev) {
    ev.preventDefault();
    const found = check(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus('sending');
    setFailMsg('');
    try {
      await sendInquiry(values);
      setStatus('sent');
      setValues(EMPTY);
    } catch (err) {
      if (err.fields && Object.keys(err.fields).length) setErrors(err.fields);
      setFailMsg(
        err.status === 429
          ? 'Too many messages from this connection. Please try again in a few minutes.'
          : 'We could not send your message. Check the highlighted fields or call us on +1 442 233 2280.'
      );
      setStatus('failed');
    }
  }

  if (status === 'sent') {
    return (
      <div className="form thanks" role="status">
        <h3>Message received.</h3>
        <p>Thank you. A member of the Lunar Orbit team will reply to the email address you gave.</p>
        <button className="btn ghost" type="button" onClick={() => setStatus('idle')}>
          Send another message
        </button>
      </div>
    );
  }

  const bad = (k) => (errors[k] ? true : undefined);

  return (
    <form className="form" onSubmit={submit} noValidate>
      <h3>Request services</h3>
      {status === 'failed' && (
        <p className="banner bad" role="alert">
          {failMsg}
        </p>
      )}
      <div className="f2">
        <div className="field">
          <label htmlFor="cf-name">Name</label>
          <input id="cf-name" autoComplete="name" value={values.name} onChange={set('name')} aria-invalid={bad('name')} aria-describedby={errors.name ? 'cf-name-e' : undefined} />
          {errors.name && <span className="err" id="cf-name-e">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="cf-email">Email</label>
          <input id="cf-email" type="email" autoComplete="email" value={values.email} onChange={set('email')} aria-invalid={bad('email')} aria-describedby={errors.email ? 'cf-email-e' : undefined} />
          {errors.email && <span className="err" id="cf-email-e">{errors.email}</span>}
        </div>
      </div>
      <div className="f2">
        <div className="field">
          <label htmlFor="cf-company">Company (optional)</label>
          <input id="cf-company" autoComplete="organization" value={values.company} onChange={set('company')} />
        </div>
        <div className="field">
          <label htmlFor="cf-interest">I need help with</label>
          <select id="cf-interest" value={values.interest} onChange={set('interest')}>
            {INTERESTS.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="cf-message">Message</label>
        <textarea id="cf-message" rows="5" value={values.message} onChange={set('message')} aria-invalid={bad('message')} aria-describedby={errors.message ? 'cf-message-e' : undefined} />
        {errors.message && <span className="err" id="cf-message-e">{errors.message}</span>}
      </div>
      {/* Honeypot: people never see this field, bots fill it in. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
      </div>
      <button className="btn gold" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
