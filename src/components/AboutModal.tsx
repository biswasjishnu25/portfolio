import Modal from './Modal';
import { person, seasons } from '../data/portfolio';

export default function AboutModal({ onClose, onPlay }: { onClose: () => void; onPlay: () => void }) {
  return (
    <Modal label="About the series" onClose={onClose}>
      <div className="m-head about-head">
        <img src={person.portrait} alt={person.name} />
        <div>
          <p className="kicker">About the series</p>
          <h2>{person.name}</h2>
          <p className="muted">{person.role}</p>
        </div>
      </div>
      <div className="m-body">
        {person.about.map((p) => (
          <p key={p.slice(0, 20)}>{p}</p>
        ))}
        <dl className="facts">
          <div>
            <dt>Based in</dt>
            <dd>{person.location}</dd>
          </div>
          <div>
            <dt>Seasons</dt>
            <dd>{seasons.map((s) => s.city).join(', ')}</dd>
          </div>
          <div>
            <dt>Contact</dt>
            <dd>
              <a href={`mailto:${person.email}`}>{person.email}</a>
            </dd>
          </div>
        </dl>
        <div className="ctas">
          <button className="btn primary" onClick={onPlay}>
            Play intro
          </button>
          <a className="btn ghost" href={person.resume} target="_blank" rel="noreferrer">
            Open resume
          </a>
        </div>
      </div>
    </Modal>
  );
}
