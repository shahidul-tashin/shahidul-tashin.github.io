import { profile, supervisor, research, publications, education, courses, experience, awards, news } from '../data.js'

const H = ({ children }) => <h1 className="mb-6 inline-block border-b-2 border-secondary pb-1 text-3xl font-bold">{children}</h1>
const Card = ({ children }) => <div className="card mb-4 border border-base-300 bg-base-100"><div className="card-body p-5">{children}</div></div>

export function Research() {
  return (
    <>
      <H>Research</H>
      {research.map((r) => (
        <Card key={r.title}>
          <h2 className="font-serif text-xl font-bold">{r.title}</h2>
          <p className="text-sm opacity-70">{r.meta}</p>
          <p>{r.text}</p>
          <div className="flex flex-wrap gap-2">{r.tags.map((t) => <span key={t} className="badge badge-outline">{t}</span>)}</div>
        </Card>
      ))}
      <p>Supervisor: <a className="link link-primary" href={supervisor.url} target="_blank" rel="noreferrer">{supervisor.name}</a>, {supervisor.title}. Member of the <a className="link link-primary" href={supervisor.labUrl} target="_blank" rel="noreferrer">{supervisor.lab}</a>.</p>
    </>
  )
}

export function Publications() {
  return (
    <>
      <H>Publications</H>
      {publications.map((p) => (
        <div key={p.title} className="collapse collapse-arrow mb-3 border border-base-300 bg-base-100">
          <input type="checkbox" defaultChecked={!!p.open} aria-label={p.title} />
          <div className="collapse-title font-semibold">{p.title}</div>
          <div className="collapse-content">
            <p>{p.detail}</p>
            {p.link && <a className="link link-primary" href={p.link} target="_blank" rel="noreferrer">{p.linkLabel}</a>}
          </div>
        </div>
      ))}
    </>
  )
}

export function Education() {
  return (
    <>
      <H>Education</H>
      <div className="grid gap-4 md:grid-cols-2">
        {education.map((e) => (
          <Card key={e.degree}>
            <h2 className="font-serif text-lg font-bold">{e.degree}</h2>
            <p className="text-sm opacity-70">{[e.place, e.when, e.note].filter(Boolean).join(' | ')}</p>
          </Card>
        ))}
      </div>
      <h2 className="mb-3 mt-8 font-serif text-2xl font-bold">PMSCS courses</h2>
      {courses.map((c) => <p key={c.sem} className="mb-2"><b>{c.sem}:</b> {c.list}</p>)}
      <h2 className="mb-3 mt-8 font-serif text-2xl font-bold">Teaching and experience</h2>
      {experience.map((x) => (
        <Card key={x.role}><h3 className="font-bold">{x.role}</h3><p className="text-sm opacity-70">{x.place} | {x.when}</p><p>{x.text}</p></Card>
      ))}
      <h2 className="mb-3 mt-8 font-serif text-2xl font-bold">Awards</h2>
      <Card><ul className="list-disc space-y-1 pl-5">{awards.map((a) => <li key={a}>{a}</li>)}</ul></Card>
    </>
  )
}

export function News() {
  return (
    <>
      <H>News</H>
      <ul className="divide-y divide-base-300">
        {news.map((n, i) => <li key={i} className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-6"><span className="w-24 shrink-0 font-semibold text-secondary">{n.date}</span><span>{n.text}</span></li>)}
      </ul>
    </>
  )
}

export function CV() {
  return (
    <>
      <H>CV</H>
      <p className="mb-4">My CV is a PDF, updated as my work progresses.</p>
      <div className="flex flex-wrap gap-3">
        <a href={profile.cv} download className="btn btn-primary">Download CV (PDF)</a>
        <a href={profile.cv} target="_blank" rel="noreferrer" className="btn btn-outline btn-primary">View in browser</a>
      </div>
      <p className="mt-3 text-sm opacity-70">Last updated: {profile.cvUpdated}</p>
    </>
  )
}

export function Contact() {
  return (
    <>
      <H>Contact</H>
      <p className="mb-4">Open to research collaboration, questions and feedback on my work.</p>
      <Card>
        <p>Email: <a className="link link-primary" href={`mailto:${profile.email}`}>{profile.email}</a></p>
        <p>{profile.address}</p>
        <div className="flex flex-wrap gap-4">{profile.links.map((l) => <a key={l.label} className="link link-primary" href={l.url} target="_blank" rel="noreferrer">{l.label}</a>)}</div>
      </Card>
    </>
  )
}
