import { isExternalHref, site } from '../data/site'
import { ArrowIcon } from './Icons'

export function Devlog() {
  return (
    <section className="section" id="etc">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">{site.etc.sectionKicker}</p>
          <h2>{site.etc.heading}</h2>
          <p>{site.etc.intro}</p>
        </div>

        <div className="etc-layout">
          <div>
            <h3 className="subhead">Recent devlog</h3>
            <div className="devlog-list">
              {site.etc.devlog.map((entry) => (
                <article key={entry.id} className="devlog-card">
                  <div className="devlog-meta">
                    <time dateTime={entry.date}>{formatDate(entry.date)}</time>
                    <span>{entry.tag}</span>
                  </div>
                  <h4>{entry.title}</h4>
                  <p>{entry.excerpt}</p>
                  <a href={entry.href}>
                    {entry.linkLabel}
                    <ArrowIcon className="icon" />
                  </a>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="subhead">Side projects</h3>
            <div className="project-list">
              {site.etc.projects.map((project) => {
                const external = isExternalHref(project.href)
                return (
                  <a
                    key={project.id}
                    className="project-card"
                    href={project.href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <div className="project-top">
                      <span>{project.kind}</span>
                      <span>{project.status}</span>
                    </div>
                    <h4>{project.title}</h4>
                    <p>{project.summary}</p>
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(`${value}T00:00:00`))
}
