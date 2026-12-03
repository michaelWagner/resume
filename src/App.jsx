import { Navigate, NavLink, Route, Routes } from 'react-router-dom'
import About from './components/About/About.jsx'
import Projects from './components/Projects/Projects.jsx'

const navClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${isActive ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'
  }`

export default function App({ resume }) {
  return (
    <div className="min-h-screen bg-ink">
      <header className="no-print border-b border-white/[0.07]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <NavLink
            to="/resume/about"
            aria-label="Mikey Wagner"
            className="group inline-grid font-display text-lg font-bold tracking-tight text-white"
          >
            <span className="col-start-1 row-start-1 transition-all duration-300 ease-in-out group-hover:opacity-0 group-hover:scale-95 group-focus-visible:opacity-0">
              <span className="text-accent">M</span>
              <span className="text-accent">W</span>
            </span>

            {/* Full name */}
            <span
              className="
                col-start-1 row-start-1 whitespace-nowrap
                [clip-path:inset(0_100%_0_0)]
                transition-[clip-path] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]
                group-hover:[clip-path:inset(0_0_0_0)]
                group-focus-visible:[clip-path:inset(0_0_0_0)]"
            >
              <span className="text-accent">M</span>ikey{" "}
              <span className="text-accent">W</span>agner
            </span>
          </NavLink>
          <nav aria-label="Main navigation" className="flex items-center gap-1">
            <NavLink to="/resume/about" className={navClass}>About</NavLink>
            <NavLink to="/resume/projects" className={navClass}>Projects</NavLink>
          </nav>
        </div>
      </header>

      <main className="page-shell mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <Routes>
          <Route path="/resume/about" element={<About resume={resume} />} />
          <Route path="/resume/projects" element={<Projects projects={resume.projects ?? []} />} />
          <Route path="/resume" element={<Navigate to="/resume/about" replace />} />
          <Route path="/" element={<Navigate to="/resume/about" replace />} />
          <Route path="*" element={<Navigate to="/resume/about" replace />} />
        </Routes>
      </main>
      <footer className="no-print border-t border-white/[0.07] px-5 py-7 text-center text-xs text-slate-500">
        Designed and built by Mikey Wagner © 2026
      </footer>
    </div>
  )
}
