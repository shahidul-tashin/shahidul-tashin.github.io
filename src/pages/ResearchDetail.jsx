import { useParams, Link } from 'react-router-dom'
import { getResearchBySlug } from '../data/research.js'
import NotFound from './NotFound.jsx'

export default function ResearchDetail() {
  const { slug } = useParams()
  const item = getResearchBySlug(slug)

  if (!item) return <NotFound />

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-8 max-w-content mx-auto">
      <Link to="/research" className="eyebrow inline-block">← All research</Link>
      <h1>{item.title}</h1>

      <div className="flex flex-wrap gap-3 mb-6">
        <span className={`badge rounded-sm border-none font-mono text-xs ${item.status === 'Published' ? 'bg-brass-soft text-brass' : 'bg-ink text-paper'}`}>
          {item.status}
        </span>
      </div>

      <div className="font-mono text-sm text-slate border-l-2 border-brass-soft pl-5 mb-8 grid gap-2 max-w-[440px]">
        <div><strong className="text-ink font-medium">Role</strong><br />{item.role}</div>
        <div><strong className="text-ink font-medium">Year</strong><br />{item.year}</div>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {item.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
      </div>

      <div className="post-body">
        {item.body.split('\n\n').map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      {item.citation && (
        <div className="mt-8 border-l-2 border-line pl-5 py-1">
          <p className="font-mono text-xs text-slate mb-2">Citation</p>
          <p className="text-sm text-ink mb-1">{item.citation.text}</p>
          <a href={item.citation.doi} target="_blank" rel="noreferrer" className="text-sm text-brass hover:underline">
            {item.citation.doi}
          </a>
        </div>
      )}
    </section>
  )
}
