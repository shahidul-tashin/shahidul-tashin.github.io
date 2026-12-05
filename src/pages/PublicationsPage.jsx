import { useState } from 'react';
import { Award } from 'lucide-react';
import { useApp } from '../context/AppContext';
import PublicationItem from '../components/PublicationItem';

export default function PublicationsPage() {
  const { content } = useApp();
  const [filter, setFilter] = useState('all'); // 'all' | 'journal' | 'manuscript'

  const journalPubs = content.publications.filter((p) => p.category === 'journal');
  const manuscripts = content.publications.filter((p) => p.category === 'manuscript');

  const showJournal = filter === 'all' || filter === 'journal';
  const showManuscripts = filter === 'all' || filter === 'manuscript';

  return (
    <div className="space-y-12">
      {/* Page Header + Filter Buttons */}
      <section>
        <h1 className="font-serif-academic text-3xl font-bold text-primary">
          {content.sections.publicationsPageTitle}
        </h1>
        <p className="mt-2 text-base text-base-content/75 leading-relaxed">
          {content.sections.publicationsPageSubtitle}
        </p>

        {/* Simple Filter Bar */}
        <div className="mt-5 flex flex-wrap gap-2 font-ui">
          {[
            { id: 'all', label: content.sections.allFilter },
            { id: 'journal', label: content.sections.journalPublications },
            { id: 'manuscript', label: content.sections.manuscriptsInPrep },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`btn btn-xs sm:btn-sm ${
                filter === tab.id
                  ? 'btn-primary text-primary-content'
                  : 'btn-ghost border border-base-300 text-base-content/75 hover:border-primary hover:text-primary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Manuscripts in Preparation */}
      {showManuscripts && manuscripts.length > 0 && (
        <section>
          <h2 className="academic-section-title font-serif-academic text-xl text-primary">
            {content.sections.manuscriptsInPrep}
          </h2>
          <div>
            {manuscripts.map((pub) => (
              <PublicationItem key={pub.id} pub={pub} showSummary />
            ))}
          </div>
        </section>
      )}

      {/* Journal Publications */}
      {showJournal && journalPubs.length > 0 && (
        <section>
          <h2 className="academic-section-title font-serif-academic text-xl text-primary">
            {content.sections.journalPublications}
          </h2>
          <div>
            {journalPubs.map((pub) => (
              <PublicationItem key={pub.id} pub={pub} showSummary />
            ))}
          </div>
        </section>
      )}

      {/* Conference & Poster Presentations */}
      <section>
        <h2 className="academic-section-title font-serif-academic text-xl text-primary">
          {content.sections.conferencePresentations}
        </h2>
        <div className="space-y-4">
          {content.presentations.map((pres, idx) => (
            <article
              key={idx}
              className="py-3.5 border-b border-base-300/80 last:border-b-0 flex flex-col sm:flex-row sm:items-start justify-between gap-2"
            >
              <div>
                <h3 className="font-serif-academic text-base font-semibold text-base-content">
                  {pres.title}
                </h3>
                <p className="mt-1 text-sm text-base-content/75">
                  {pres.event} · <span className="italic">{pres.location}</span>
                </p>
                {pres.award && (
                  <span className="mt-2 inline-flex items-center gap-1 font-ui text-xs font-medium text-primary bg-primary/10 border border-primary/25 px-2.5 py-0.5 rounded">
                    <Award className="w-3.5 h-3.5" />
                    {pres.award}
                  </span>
                )}
              </div>
              <span className="font-ui text-xs sm:text-sm font-medium text-primary shrink-0">
                {pres.date}
              </span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
