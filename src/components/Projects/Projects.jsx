import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const assetUrl = (path) => `${import.meta.env.BASE_URL}${String(path ?? '').replace(/^\//, '')}`

export default function Projects({ projects = [] }) {
  const location = useLocation()

  useEffect(() => {
    const anchor = decodeURIComponent(location.hash.replace(/^#/, ''))
    if (!anchor) return
    requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }, [location.hash])

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">Selected work</p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Projects</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">A selection of products, tools, and experiences I've helped design and build.</p>
        </div>
        <Link to="/about" className="no-print text-sm font-semibold text-slate-400 transition hover:text-white">← Back to resume</Link>
      </div>

      <div className="space-y-7">
        {projects.map((project, index) => (
          <article id={project.anchor} key={project.anchor || project.name} className="scroll-mt-8 overflow-hidden rounded-3xl border border-white/[0.08] bg-panel">
            {project.image && (
              <div className="group overflow-hidden p-9 border-b border-white/[0.08] bg-[#1b2026]">
                <img
                  src={assetUrl(project.image)}
                  alt={`${project.name} project preview`}
                  loading="lazy"
                  className="max-h-[440px] w-full object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            )}
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">{String(index + 1).padStart(2, '0')}</span>
                <h2 className="font-display text-xl font-bold text-white sm:text-2xl">{project.name}</h2>
                {project.url && (
                  <a href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`} className="text-sm text-slate-500 transition hover:text-accent">↗</a>
                )}
              </div>
              {project.company && <p className="mt-2 text-xs font-semibold text-slate-500">{project.company}</p>}
              {project.description && <p className="mt-4 text-sm leading-7 text-slate-300">{project.description}</p>}
              {project.highlights?.length > 0 && (
                <ul className="mt-5 space-y-2 pl-4 text-sm leading-6 text-slate-300 marker:text-accent">
                  {project.highlights.map((highlight, idx) => <li key={idx} className="list-disc">{highlight}</li>)}
                </ul>
              )}
              {project.keywords?.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.keywords.map((keyword) => <span key={keyword} className="
                    rounded-lg bg-white/[0.06] px-2.5 py-1.5
                    text-xs font-medium text-slate-300
                    transition-all duration-200 ease-out
                    hover:scale-[1.05]
                    hover:bg-white/[0.10]
                    hover:text-white
                  "
                  >
                    {keyword}
                  </span>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
