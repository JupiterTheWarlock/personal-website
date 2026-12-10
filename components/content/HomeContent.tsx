/* eslint-disable @next/next/no-img-element */
import { avatarUrl, type ContentCardData } from '@/app/content/home';
import { sewerKingVersion } from '@/app/content/sewer-king';
import type { Messages } from '@/app/i18n/messages';
import PresentationModes from './PresentationModes';
import SocialLinks from './SocialLinks';
import { TAP_TAP_URL } from './TapTapPlay';

const brandName = 'Jupiter The Warlock';
const email = 'jupiterthewarlock679@gmail.com';

interface HomeContentProps {
  copy: Pick<Messages, 'hero' | 'nav' | 'social' | 'home' | 'sewerKing'>;
  content: { games: ContentCardData[]; explorations: ContentCardData[]; notes: ContentCardData[] };
}

function excerpt(text: string, length = 88) {
  const characters = Array.from(text.trim());
  return characters.length > length
    ? `${characters.slice(0, length).join('')}…`
    : text.trim();
}

function external(url: string) {
  return url.startsWith('/') ? {} : { target: '_blank', rel: 'noopener noreferrer' };
}

function SectionHeading({ index, title, more }: {
  index: number;
  title: string;
  more?: { href: string; label: string };
}) {
  return (
    <div className="section-heading">
      <span className="section-index" aria-hidden="true">{String(index).padStart(2, '0')}</span>
      <h2>{title}</h2>
      {more ? <a className="section-more" href={more.href} {...external(more.href)}>{more.label} ↗</a> : null}
    </div>
  );
}

export default function HomeContent({ copy, content }: HomeContentProps) {
  const { games, explorations, notes } = content;
  const [featured, ...otherGames] = games;
  const latestNote = notes[0];
  const edition = `${copy.sewerKing.edition} · ${sewerKingVersion}`;

  return (
    <div className="home-shell">
      <PresentationModes />
      <section id="home" className="lab-hero">
        <div className="hero-copy">
          <div className="hero-who">
            <img className="hero-avatar" src={avatarUrl} alt="" width={52} height={52} />
            <p className="hero-subtitle">{copy.hero.subtitle}</p>
          </div>
          <h1>{copy.hero.title}</h1>
          {copy.hero.title !== brandName ? <p className="hero-alias" lang="en">{brandName}</p> : null}
          <p className="hero-slogan">{copy.hero.slogan}</p>
          <div className="hero-actions">
            <a className="button-primary" href={TAP_TAP_URL} target="_blank" rel="noopener noreferrer">
              {copy.home.playLatest} <span aria-hidden="true">→</span>
            </a>
            <a className="button-secondary" href="#games">{copy.home.browseWork}</a>
          </div>
          <dl className="hero-status">
            <div className="hero-status--live">
              <dt>{copy.home.nowBuilding}</dt>
              <dd><a href={featured.url} {...external(featured.url)}>{featured.title}</a> · {edition}</dd>
            </div>
            {latestNote ? (
              <div>
                <dt>{copy.home.latestNote}</dt>
                <dd><a href={latestNote.url} {...external(latestNote.url)}>{latestNote.title}</a></dd>
              </div>
            ) : null}
          </dl>
        </div>
      </section>

      <div className="home-panels">
        <section id="games" className="lab-section">
          <SectionHeading index={1} title={copy.nav.games}
            more={{ href: 'https://jupiter-the-warlock.itch.io/', label: copy.home.allOnItch }} />
          <article className="feature-card">
            <a className="feature-media" href={featured.url} {...external(featured.url)} tabIndex={-1} aria-hidden="true">
              <img src={featured.image} alt="" />
            </a>
            <div className="feature-body">
              <span className="feature-badge"><i aria-hidden="true" />{edition}</span>
              <h3><strong>{featured.title}</strong></h3>
              <p className="feature-tagline">{featured.description}</p>
              <p className="feature-description">{copy.sewerKing.description}</p>
              <div className="hero-actions">
                <a className="button-primary" href={TAP_TAP_URL} target="_blank" rel="noopener noreferrer">{copy.sewerKing.play}</a>
                <a className="button-secondary" href={featured.url} {...external(featured.url)}>{copy.home.gameDetails}</a>
              </div>
            </div>
          </article>
          <div className="content-card-grid">
            {otherGames.map((item) => (
              <a key={item.id} className="content-card" href={item.url} {...external(item.url)}>
                {item.image ? (
                  <span className={`content-card-image${item.imageFit === 'contain' ? ' content-card-image--contain' : ''}`}>
                    <img src={item.image} alt="" loading="lazy" />
                  </span>
                ) : null}
                <span className="content-card-copy">
                  <strong>{item.title}</strong>
                  <span>{excerpt(item.description)}</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section id="exploring" className="lab-section">
          <SectionHeading index={2} title={copy.nav.exploring}
            more={{ href: 'https://github.com/JupiterTheWarlock', label: copy.home.onGitHub }} />
          <div className="repo-grid">
            {explorations.map((item) => {
              const [owner, name] = new URL(item.url).pathname.split('/').filter(Boolean);
              return (
                <a key={item.id} className="repo-card" href={item.url} {...external(item.url)}>
                  <span className="repo-bar" aria-hidden="true"><i /><i /><i /><span>github.com</span></span>
                  <span className="repo-body">
                    <span className="repo-path" aria-hidden="true">{owner}/</span>
                    <strong>{item.title || name}</strong>
                    <span className="repo-description">{excerpt(item.description, 120)}</span>
                  </span>
                </a>
              );
            })}
          </div>
        </section>

        <section id="notes" className="lab-section">
          <SectionHeading index={3} title={copy.nav.notes} />
          <div className="note-list">
            {notes.map((item) => (
              <a key={item.id} className={`note-card${item.image ? '' : ' note-card--text-only'}`} href={item.url} {...external(item.url)}>
                {item.image ? <img src={item.image} alt="" loading="lazy" /> : null}
                <span className="note-copy">
                  <span className="note-source" aria-hidden="true">X ↗</span>
                  <strong>{item.title}</strong>
                  <span>{excerpt(item.description, 120)}</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section id="contact" className="lab-section">
          <SectionHeading index={4} title={copy.nav.contact} />
          <div className="contact-card">
            <img className="contact-avatar" src={avatarUrl} alt={copy.hero.title} loading="lazy" />
            <div className="contact-details">
              <a className="contact-email" href={`mailto:${email}`}>{email} ↗</a>
              <SocialLinks labels={copy.social} />
            </div>
          </div>
        </section>

        <footer className="footer">
          <div className="footer-panel">
            <span>{copy.hero.motto}</span>
            <span>© {new Date().getFullYear()} {brandName}</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
