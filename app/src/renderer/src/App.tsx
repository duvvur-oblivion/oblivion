import type { DesignSystem } from '@oblivion/shared'

// A tiny example so we can see the shared rules working.
const example: DesignSystem = {
  id: 'ods',
  name: 'Oblivion DS',
  basedOn: 'ODS',
  collections: [],
  components: [],
  releases: []
}

const steps = [
  { label: 'Desktop app running', done: true },
  { label: 'Shared rules connected', done: true },
  { label: 'Figma plugin: Register', done: false },
  { label: 'Live component previews', done: false }
]

function Mark() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" className="glow">
      <circle cx="12" cy="12" r="8" fill="none" stroke="#fff" strokeWidth="2.2"
        strokeDasharray="40 10.3" transform="rotate(-50 12 12)" />
      <circle cx="12" cy="12" r="2.6" fill="#5BE36B" />
    </svg>
  )
}

export function App() {
  return (
    <main className="canvas">
      <section className="node">
        <div className="brand">
          <Mark />
          <div>
            <h1>Oblivion</h1>
            <p>Change it once. Forget it.</p>
          </div>
        </div>
        <div className="list">
          {steps.map((s) => (
            <div className="row" key={s.label}>
              <span>{s.label}</span>
              {s.done ? <span className="ok">✓</span> : <span className="next">Next</span>}
            </div>
          ))}
        </div>
        <p className="foot">
          Milestone 0 · Foundation · first system: {example.name} · Electron {window.oblivion?.versions.electron}
        </p>
      </section>
    </main>
  )
}
