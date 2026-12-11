import Modal from './Modal';
import PosterArt from './PosterArt';
import { BeforeAfter, PhotoCredit, RealPhoto } from './Photo';
import { photos } from '../data/photos';
import { Poster } from './Originals';
import { ErosionReal, LulcReal } from './RealData';
import { AnnotationReal, ChangeReal, DefectReal, NetworkReal, ReportReal } from './RealDataMore';
import { originals, type Original } from '../data/portfolio';

export default function ProjectModal({ item, onClose, onOpen }: { item: Original; onClose: () => void; onOpen: (o: Original) => void }) {
  const more = originals.filter((o) => o.genre === item.genre && o.id !== item.id).slice(0, 3);
  const ph = photos[item.id];
  const art = <PosterArt art={item.art} className="m-art" />;
  return (
    <Modal label={item.title} onClose={onClose} wide>
      <div className="m-hero" key={item.id}>
        {ph?.before ? (
          <BeforeAfter before={ph.before} after={ph.main} fallback={art} />
        ) : (
          <RealPhoto photo={ph?.main} className="m-art" width={1400} fallback={art} />
        )}
        <div className="m-fade" aria-hidden="true" />
        <div className="m-title">
          <p className="poster-tag">J ORIGINAL</p>
          <h2>{item.title}</h2>
          <p className="m-log">{item.logline}</p>
        </div>
      </div>
      <div className="m-body">
        {ph && (
          <p className="credit">
            {ph.before && (
              <>
                <PhotoCredit photo={ph.before} label="Left" />{' '}
              </>
            )}
            <PhotoCredit photo={ph.main} label={ph.before ? 'Right' : 'Image'} />
            {ph.before ? ' Drag across the image to compare the two dates.' : ''}
          </p>
        )}
        <ul className="meta" aria-label="Details">
          <li className={item.status === 'Ongoing' ? 'new' : ''}>{item.status}</li>
          <li>{item.genre}</li>
          {item.realData && <li>Real data</li>}
        </ul>
        <div className="m-cols">
          <div>
            {item.story.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <aside>
            {item.impact.length > 0 && (
              <dl className="impact">
                {item.impact.map((m) => (
                  <div key={m.label}>
                    <dt>{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <p className="small-h">Built with</p>
            <ul className="chips">
              {item.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </aside>
        </div>
        {item.realData === 'gma-lulc' && <LulcReal />}
        {item.realData === 'majuli' && <ErosionReal />}
        {item.realData === 'levir' && <ChangeReal />}
        {item.realData === 'insplad' && <DefectReal />}
        {item.realData === 'report' && <ReportReal />}
        {item.realData === 'annotation' && <AnnotationReal />}
        {item.realData === 'bharatnet' && <NetworkReal />}
        {more.length > 0 && (
          <>
            <h3 className="small-h">More like this</h3>
            <div className="more-row">
              {more.map((o) => (
                <Poster key={o.id} item={o} onOpen={onOpen} />
              ))}
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}
