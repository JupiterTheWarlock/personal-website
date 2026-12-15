import Image from 'next/image';
import { getMessages } from '@/app/i18n/messages';
import type { Locale } from '@/app/i18n/config';
import { sewerKingArtwork, sewerKingDemo } from '@/app/content/sewer-king';

export default function GameIntroduction({ locale, backHref }: {
  locale: Locale; backHref: string;
}) {
  const copy = getMessages(locale).sewerKing;
  return (
    <article className="game-page">
      <a className="game-back game-link" href={backHref}>← {copy.back}</a>
      <header className="game-heading">
        <p className="game-version">{copy.edition}</p>
        <h1>{copy.title}</h1>
        <p className="game-description">{copy.tagline}</p>
        <p className="game-note">{copy.gameLanguage}</p>
      </header>
      <section className="unity-player" aria-label={copy.play}>
        <div className="game-launch">
          <a className="game-button game-button--primary" href={sewerKingDemo(locale)} target="_blank" rel="noopener noreferrer">
            {copy.play} ↗
          </a>
          <p>{copy.downloadNote}</p>
        </div>
      </section>
      <div className="game-overview">
        <figure className="game-artwork">
          <Image src={sewerKingArtwork(locale)} alt={copy.artworkAlt} width={1232} height={706} />
          <figcaption>{copy.artworkCaption}</figcaption>
        </figure>
        <div>
          <p className="game-description">{copy.description}</p>
          <p className="game-note">{copy.assetNote}</p>
        </div>
      </div>
      <div className="game-details">
        <section>
          <h2>{copy.controlsTitle}</h2>
          <h3>{copy.desktopTitle}</h3>
          <p>{copy.desktopCombat}</p>
          <p>{copy.desktopMap}</p>
          <h3>{copy.touchTitle}</h3>
          <p>{copy.touchControls}</p>
          <p>{copy.platformNote}</p>
        </section>
        <section>
          <h2>{copy.beginnerTitle}</h2>
          <p>{copy.beginnerNote}</p>
          <h2>{copy.saveTitle}</h2>
          <p>{copy.saveNote}</p>
        </section>
      </div>
    </article>
  );
}
