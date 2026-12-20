import { useState } from 'react'
import { site } from '../data/site'
import { CharacterSheetModal } from './CharacterSheetModal'
import { ArrowIcon } from './Icons'

export function Hero() {
  const secondary = site.hero.secondaryCta
  const art = site.artwork
  const [sheetOpen, setSheetOpen] = useState(false)

  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="kicker">{site.hero.kicker}</p>
          <p className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            {site.brand.status}
          </p>
          <h1>
            {site.brand.name.split(' ').map((word) => (
              <span key={word}>{word}</span>
            ))}
          </h1>
          <p className="hero-handle">@{site.brand.creatorHandle}</p>
          <p className="hero-tagline">{site.brand.tagline}</p>
          <p className="hero-bio">{site.brand.bio}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={site.hero.primaryCta.href}>
              {site.hero.primaryCta.label}
              <ArrowIcon className="icon" />
            </a>
            <a
              className="btn btn-ghost"
              href={secondary.href}
              {...(secondary.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
            >
              {secondary.label}
            </a>
            <a className="btn btn-ghost" href={site.hero.tertiaryCta.href}>
              {site.hero.tertiaryCta.label}
            </a>
          </div>
        </div>

        <aside className="hero-character" aria-label={art.cardTitle}>
          <p className="panel-label">{art.cardKicker}</p>
          <p className="character-name">{art.cardTitle}</p>
          <div className="character-frame">
            <img
              src={art.heroSrc}
              alt={art.heroAlt}
              width={art.heroWidth}
              height={art.heroHeight}
            />
          </div>
          <button
            className="btn btn-ghost character-sheet-btn"
            type="button"
            onClick={() => setSheetOpen(true)}
          >
            {art.sheetButton}
          </button>
        </aside>
      </div>
      {sheetOpen ? (
        <CharacterSheetModal open onClose={() => setSheetOpen(false)} />
      ) : null}
    </section>
  )
}
