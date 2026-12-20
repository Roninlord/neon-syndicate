import { useMemo, useState } from 'react'
import { getRoadmapProgress, site } from '../data/site'
import { GalleryArt } from './GalleryArt'

export function GameShowcase() {
  const gallery = site.game.gallery
  const [activeId, setActiveId] = useState<string>(gallery[0]?.id ?? '')
  const activeIndex = Math.max(
    0,
    gallery.findIndex((item) => item.id === activeId),
  )
  const active = gallery[activeIndex] ?? gallery[0]
  const progress = useMemo(() => getRoadmapProgress(), [])

  const showIndex = (index: number) => {
    const next = gallery[(index + gallery.length) % gallery.length]
    if (next) setActiveId(next.id)
  }

  if (!active) return null

  return (
    <section className="section section-game" id="game">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">{site.game.sectionKicker}</p>
          <h2>{site.game.title}</h2>
          <div className="game-meta">
            <span className="badge">{site.game.status}</span>
            <span className="badge badge-muted">{site.game.genre}</span>
          </div>
        </div>

        <div className="game-layout">
          <div className="game-copy">
            <p className="game-pitch">{site.game.pitch}</p>
            <ul className="tag-row">
              {site.game.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <div className="feature-grid">
              {site.game.features.map((feature) => (
                <article key={feature.title} className="feature-card">
                  <h3>{feature.title}</h3>
                  <p>{feature.detail}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="gallery">
            <div
              className="gallery-stage"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'ArrowRight') showIndex(activeIndex + 1)
                if (event.key === 'ArrowLeft') showIndex(activeIndex - 1)
              }}
            >
              <GalleryArt art={active.art} title={active.title} gameTitle={site.game.title} />
              <div className="gallery-caption">
                <div>
                  <strong>{active.title}</strong>
                  <p>{active.caption}</p>
                </div>
                <div className="gallery-controls">
                  <button type="button" onClick={() => showIndex(activeIndex - 1)}>
                    Prev
                  </button>
                  <span>
                    {activeIndex + 1} / {gallery.length}
                  </span>
                  <button type="button" onClick={() => showIndex(activeIndex + 1)}>
                    Next
                  </button>
                </div>
              </div>
            </div>
            <div className="gallery-thumbs" role="tablist" aria-label="Concept frames">
              {gallery.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={item.id === active.id}
                  className={item.id === active.id ? 'is-active' : undefined}
                  onClick={() => setActiveId(item.id)}
                >
                  <GalleryArt art={item.art} title={item.title} gameTitle={site.game.title} />
                  <span>{item.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="roadmap">
          <div className="roadmap-head">
            <div>
              <p className="kicker">{site.game.roadmap.label}</p>
              <h3>Build progress</h3>
              <p>{site.game.roadmap.summary}</p>
            </div>
            <div className="roadmap-score">
              <strong>{progress}%</strong>
              <span>overall</span>
            </div>
          </div>
          <div
            className="progress-track"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            aria-label="Overall development progress"
          >
            <span style={{ width: `${progress}%` }} />
          </div>
          <ol className="milestone-list">
            {site.game.roadmap.milestones.map((milestone) => (
              <li key={milestone.id} className={`milestone milestone--${milestone.status}`}>
                <div className="milestone-top">
                  <strong>{milestone.title}</strong>
                  <span>{milestone.status}</span>
                </div>
                <p>{milestone.detail}</p>
                <div className="milestone-bar" aria-hidden="true">
                  <span style={{ width: `${milestone.progress}%` }} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
