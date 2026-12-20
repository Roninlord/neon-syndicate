import { site } from '../data/site'
import { SocialIcon } from './Icons'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <p className="footer-brand">{site.brand.name}</p>
          <p className="footer-handle">@{site.brand.creatorHandle}</p>
          <p>{site.footer.note}</p>
        </div>
        <div className="footer-socials">
          {site.socials.links.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.platform} ${social.handle}`}
            >
              <SocialIcon id={social.id} className="icon" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
