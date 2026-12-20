import { site } from '../data/site'

export function Contact() {
  return (
    <section className="section" id="contact">
      <div className="wrap">
        <div className="contact-panel">
          <p className="kicker">{site.contact.kicker}</p>
          <h2>{site.contact.heading}</h2>
          <p>{site.contact.body}</p>
          <ul className="tag-row">
            {site.contact.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href={site.community.discordUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {site.contact.ctaLabel}
            </a>
            <a
              className="btn btn-ghost"
              href={site.contact.secondaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {site.contact.secondaryCta.label}
            </a>
          </div>
          <p className="contact-email">@{site.brand.creatorHandle}</p>
        </div>
      </div>
    </section>
  )
}
