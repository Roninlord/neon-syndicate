import { site } from '../data/site'
import { ArrowIcon, SocialIcon } from './Icons'

export function Socials() {
  return (
    <section className="section" id="socials">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">Socials hub</p>
          <h2>{site.socials.heading}</h2>
          <p>{site.socials.intro}</p>
        </div>

        <div className="social-grid">
          {site.socials.links.map((social) => (
            <a
              key={social.id}
              className={`social-card social-card--${social.id}`}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="social-icon-wrap">
                <SocialIcon id={social.id} className="icon" />
              </span>
              <span className="social-meta">
                <span className="social-platform">{social.platform}</span>
                <span className="social-handle">{social.handle}</span>
                <span className="social-blurb">{social.blurb}</span>
              </span>
              <ArrowIcon className="icon social-arrow" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
