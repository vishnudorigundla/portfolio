import { lazy, Suspense } from 'react'
import {
  profile,
  about,
  facts,
  stats,
  hackathons,
  projects,
  skills,
  learningAws,
  certifications,
  otherLearning,
  experience,
  education,
} from './data.js'

const Hero3D = lazy(() => import('./Hero3D.jsx'))

const photoSrc = `${import.meta.env.BASE_URL}${profile.photo}`

function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function Tags({ list }) {
  return (
    <ul className="tags">
      {list.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

// Turns "A → B → Bronze → Silver → Gold" into chips; the medallion layers get their metal colour.
function Flow({ text }) {
  const steps = text.split(' → ')
  return (
    <ol className="flow" aria-label="Data flow">
      {steps.map((s) => {
        const k = s.toLowerCase()
        const tier = k.startsWith('bronze') ? 'bronze' : k.startsWith('silver') ? 'silver' : k.startsWith('gold') ? 'gold' : ''
        return (
          <li key={s} className={tier ? `tier-${tier}` : ''}>
            {s}
          </li>
        )
      })}
    </ol>
  )
}

function ProjectCard({ p, featured }) {
  return (
    <li className={`card${featured ? ' featured' : ''}`}>
      <h3>{p.name}</h3>
      {p.flow && <Flow text={p.flow} />}
      <p className="card-summary">{p.summary}</p>
      <Tags list={p.stack} />
      {p.points.length > 0 && (
        <details className="more">
          <summary>How it works</summary>
          <ul className="bullets">
            {p.points.map((pt, j) => (
              <li key={j}>{pt}</li>
            ))}
          </ul>
        </details>
      )}
      <div className="card-links">
        {p.links.map((l) => (
          <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
            {l.label}
          </a>
        ))}
      </div>
    </li>
  )
}

export default function App() {
  const hasHackathons = hackathons.length > 0

  return (
    <>
      <header className="nav">
        <a href="#top" className="brand">
          VD
        </a>
        <nav aria-label="Sections">
          {hasHackathons && <a href="#hackathons">Hackathons</a>}
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#certifications" className="hide-sm">
            Certifications
          </a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <div className="hero">
          <div className="hero-canvas" aria-hidden="true">
            <Suspense fallback={null}>
              <Hero3D />
            </Suspense>
          </div>
          <div className="hero-grid">
            <div className="medallion">
              <img src={photoSrc} alt={profile.photoAlt} width="400" height="400" />
            </div>
            <div className="hero-copy">
              <p className="title">{profile.title}</p>
              <h1>
                {profile.name.split(' ').map((w) => (
                  <span key={w}>{w}</span>
                ))}
              </h1>
              <p className="headline">{profile.headline}</p>
              <ul className="focus">
                {profile.focus.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div className="actions">
                <a className="btn primary" href="#projects">
                  See my work
                </a>
                <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>

        <dl className="stats">
          {stats.map((s) => (
            <div key={s.label}>
              <dd>{s.value}</dd>
              <dt>{s.label}</dt>
            </div>
          ))}
        </dl>

        <Section id="about" title="About">
          <div className="about">
            <div className="prose">
              {about.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <dl className="facts">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        {hasHackathons && (
          <Section id="hackathons" title="Hackathon wins">
            <ul className="plates">
              {hackathons.map((h, i) => (
                <li key={i} className="plate">
                  <div className="plate-head">
                    <span className="year">{h.year}</span>
                    <span className="result">{h.result}</span>
                  </div>
                  <h3>{h.event}</h3>
                  <p className="plate-project">{h.project}</p>
                  <p>{h.summary}</p>
                  <Tags list={h.stack} />
                  {h.link && (
                    <a className="textlink" href={h.link} target="_blank" rel="noreferrer">
                      Read the story
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </Section>
        )}

        <Section id="projects" title="Projects">
          <ul className="cards">
            {projects.map((p, i) => (
              <ProjectCard key={p.name} p={p} featured={i === 0} />
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <div className="skills">
            {skills.map((g) => (
              <div key={g.group} className="skill-group">
                <h3>{g.group}</h3>
                <Tags list={g.items} />
              </div>
            ))}
          </div>
          <div className="aws">
            <h3>Learning on AWS</h3>
            <p>{learningAws.intro}</p>
            <dl>
              {learningAws.items.map((it) => (
                <div key={it.group}>
                  <dt>{it.group}</dt>
                  <dd>{it.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section id="certifications" title="Certifications">
          <ul className="certs">
            {certifications.map((c) => (
              <li key={c.name}>
                <p className="issuer">{c.issuer}</p>
                <h3>{c.name}</h3>
                <p>{c.focus}</p>
              </li>
            ))}
          </ul>
          <p className="other-learning">Also completed: {otherLearning.join('; ')}.</p>
        </Section>

        <Section id="experience" title="Experience and education">
          <ol className="timeline">
            {experience.map((e, i) => (
              <li key={i}>
                <span className="when">{e.when}</span>
                <h3>{e.title}</h3>
                <p className="place">{e.place}</p>
                {e.points.length > 0 && (
                  <ul className="bullets">
                    {e.points.map((pt, j) => (
                      <li key={j}>{pt}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
          <h3 className="subhead">Education</h3>
          <ol className="timeline">
            {education.map((e, i) => (
              <li key={i}>
                <span className="when">{e.when}</span>
                <h3>{e.title}</h3>
                <p className="place">{e.place}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" title="Contact">
          <p className="contact-line">{profile.openTo}</p>
          <a className="mail" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <div className="actions">
            <a className="btn primary" href={`mailto:${profile.email}`}>
              Email me
            </a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            {profile.resume && (
              <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">
                Resume
              </a>
            )}
          </div>
        </Section>
      </main>

      <footer className="footer">
        <p>
          {profile.name}. {profile.location}
        </p>
      </footer>
    </>
  )
}
