import { Link } from 'react-router-dom'

const assetUrl = (path) => `${import.meta.env.BASE_URL}${String(path ?? '').replace(/^\//, '')}`

function formatDate(value) {
  if (!value || value === 'Present') return value || ''
  const date = new Date(`${value.slice(0, 7)}-01T00:00:00`)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(date)
}

function SectionHeading({ eyebrow, children }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      {/* <span className="h-px w-7 bg-accent" /> */}
      <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-accent">
        {children || eyebrow}
      </h2>
    </div>
  )
}

function ExternalLink({ href, children, className = '' }) {
  if (!href) return <span className={className}>{children}</span>
  return <a href={href} target="_blank" rel="noreferrer" className={className}>{children}</a>
}

export default function About({ resume }) {
  const { basics = {}, work = [], skills = [], education = [], projects = [], references = [] } = resume ?? {}
  const location = [basics.location?.city, basics.location?.region].filter(Boolean).join(', ')

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
      <div className="min-w-0 space-y-12">
        <section className="print-surface rounded-3xl border border-white/[0.08] bg-panel p-6 shadow-2xl shadow-black/10 sm:p-9">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            {basics.picture && (
              <img
                src={assetUrl(basics.picture)}
                alt={`${basics.name ?? 'Profile'} portrait`}
                className="h-24 w-24 shrink-0 rounded-2xl object-cover ring-1 ring-white/10 sm:h-28 sm:w-28"
              />
            )}
            <div className="min-w-0">
              <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">{basics.name}</h1>
              <p className="mt-2 text-lg text-slate-300">{basics.label}</p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400">
                {basics.email && <a className="transition hover:text-accent" href={`mailto:${basics.email}`}>{basics.email}</a>}
                {location && <span>{location}</span>}
              </div>
            </div>
          </div>
          {basics.profiles?.length > 0 && (
            <div className="mt-7 flex flex-wrap gap-2 border-t border-white/[0.08] pt-5">
              {basics.profiles.map((profile) => (
                <ExternalLink key={`${profile.network}-${profile.url}`} href={profile.url} className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-accent/50 hover:text-white">
                  {profile.network}
                  <span aria-hidden="true" className="ml-1.5 text-accent">↗</span>
                </ExternalLink>
              ))}
            </div>
          )}
        </section>

        <section>
          <SectionHeading>About</SectionHeading>
          <div className="space-y-4 text-[15px] leading-7 text-slate-300">
            {basics.summary && <p>{basics.summary}</p>}
            {basics.background && <p>{basics.background}</p>}
          </div>
        </section>

        <section>
          <SectionHeading>Experience</SectionHeading>
          <div className="space-y-8">
            {work.map((experience, index) => {
              const relatedProjects = projects.filter((project) => project.company && project.company === experience.company)
              return (
                <article key={`${experience.company}-${experience.startDate}-${index}`} className="relative border-l border-white/10 pb-1 pl-6 mt-2 last:border-l-transparent">
                  <span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-ink" />
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h3 className="mt-[-5px] font-display text-lg font-semibold text-white">{experience.position}</h3>
                    <span className="shrink-0 text-xs font-medium tracking-wide text-slate-500">
                      {formatDate(experience.startDate)} <span className="text-slate-600">—</span> {formatDate(experience.endDate)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-accent">
                    <ExternalLink href={experience.website}>{experience.company}</ExternalLink>
                  </p>
                  {experience.highlights?.length > 0 && (
                    <ul className="mt-3 space-y-2 pl-4 text-sm leading-6 text-slate-300 marker:text-accent">
                      {experience.highlights.map((highlight, idx) => <li key={idx} className="list-disc">{highlight}</li>)}
                    </ul>
                  )}
                  {relatedProjects.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-3">
                      {relatedProjects.map((project) => (
                        <Link key={project.anchor || project.name} to={`/projects#${project.anchor}`} className="group inline-flex items-center gap-2 text-xs font-semibold text-accent hover:text-white">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" />{project.name}<span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        </section>

        {references.length > 0 && (
          <section className="no-print">
            <SectionHeading>References</SectionHeading>
            <div className="grid gap-4 items-start md:grid-cols-2">
              {references.map((reference, index) => (
                <figure key={`${reference.name}-${index}`} className="rounded-2xl border border-white/[0.08] bg-panel p-5">
                  <blockquote className="text-sm leading-6 text-slate-300">“{reference.quote}”</blockquote>
                  <figcaption className="mt-4 border-t border-white/[0.08] pt-3">
                    <p className="text-sm font-semibold text-white">{reference.name}</p>
                    <p className="mt-1 text-xs text-slate-500">{reference.relation}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
      </div>

      <aside className="space-y-8 lg:sticky lg:top-8">
        <section className="rounded-3xl border border-white/[0.08] bg-panel p-6">
          <SectionHeading>Skills</SectionHeading>
          <div className="flex flex-wrap gap-2">
            {skills.flatMap((group) => group.keywords ?? []).map((skill, index) => (
              <span
                key={`${skill}-${index}`}
                className="
                  rounded-lg bg-white/[0.06] px-2.5 py-1.5
                  text-xs font-medium text-slate-300
                  transition-all duration-200 ease-out
                  hover:scale-[1.05]
                  hover:bg-white/[0.10]
                  hover:text-white
                "
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/[0.08] bg-panel p-6">
          <SectionHeading>Education</SectionHeading>
          <div className="space-y-5">
            {education.map((school, index) => (
              <div key={`${school.institution}-${index}`}>
                <h3 className="text-sm font-semibold text-white">{school.institution}</h3>
                <p className="mt-1 text-xs leading-5 text-slate-400">{school.area}, {school.studyType}</p>
                <p className="mt-1 text-xs text-slate-500">{formatDate(school.startDate)} – {formatDate(school.endDate)}</p>
              </div>
            ))}
          </div>
        </section>

        <Link to="/projects" className="group flex items-center justify-between rounded-2xl border border-accent/30 bg-accent/[0.08] p-5 transition hover:border-accent/70 hover:bg-accent/[0.13]">
          <span>
            <span className="block text-sm font-semibold text-white">Selected projects</span>
            <span className="mt-1 block text-xs text-slate-400">A closer look at my work</span>
          </span>
          <span aria-hidden="true" className="text-xl text-accent transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </aside>
    </div>
  )
}
