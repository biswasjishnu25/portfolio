import { useState } from 'react';
import { person } from '../data/portfolio';

export default function Contact() {
  const [msg, setMsg] = useState('');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setMsg('Email address copied.');
    } catch {
      setMsg('Copy is blocked here. Select the address instead.');
    }
  };
  return (
    <section className="block contact" id="contact" aria-labelledby="contact-h">
      <p className="kicker">Next season</p>
      <h2 id="contact-h">Want to be in season 6?</h2>
      <p className="muted">For computer vision, remote sensing or GIS automation work, email is the fastest way to reach me.</p>
      <a className="mail" href={`mailto:${person.email}`}>
        {person.email}
      </a>
      <div className="ctas">
        <button className="btn primary" onClick={copy}>
          Copy email
        </button>
        <a className="btn ghost" href={person.resume} target="_blank" rel="noreferrer">
          Open resume
        </a>
        <a className="btn ghost" href={person.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a className="btn ghost" href={person.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
      <p className="muted small" role="status">
        {msg || `Phone ${person.phone}. Based in ${person.location}.`}
      </p>
    </section>
  );
}
