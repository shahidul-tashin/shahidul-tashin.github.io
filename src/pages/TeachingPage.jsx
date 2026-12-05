import { useApp } from '../context/AppContext';

export default function TeachingPage() {
  const { content } = useApp();

  return (
    <div className="space-y-12">
      {/* Page Header */}
      <section>
        <h1 className="font-serif-academic text-3xl font-bold text-primary">
          {content.sections.teachingPageTitle}
        </h1>
        <p className="mt-2 text-base text-base-content/75 leading-relaxed">
          {content.sections.teachingPageSubtitle}
        </p>
      </section>

      {/* Teaching & Institutional Leadership */}
      <section>
        <h2 className="academic-section-title font-serif-academic text-xl text-primary">
          {content.sections.teachingExperience}
        </h2>
        <div className="space-y-8">
          {content.teaching.map((item, idx) => (
            <article
              key={idx}
              className="p-5 sm:p-6 rounded-lg border border-base-300 bg-base-200/40"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3 className="font-serif-academic text-xl font-semibold text-base-content">
                  {item.role}
                </h3>
                <span className="font-ui text-xs sm:text-sm font-medium text-primary shrink-0">
                  {item.period}
                </span>
              </div>

              <p className="mt-1 font-ui text-sm text-base-content/75">
                {item.organization} · {item.location}
              </p>

              {/* Key Teaching Impact Metrics */}
              {item.stats && (
                <div className="mt-4 flex flex-wrap gap-2 font-ui">
                  {item.stats.map((stat) => (
                    <span
                      key={stat}
                      className="text-xs px-3 py-1 rounded-md bg-primary/10 text-primary border border-primary/20 font-medium"
                    >
                      {stat}
                    </span>
                  ))}
                </div>
              )}

              {/* Structured Sections */}
              <div className="mt-5 space-y-5">
                {item.sections.map((sec) => (
                  <div key={sec.heading}>
                    <h4 className="font-ui text-xs uppercase tracking-wider font-semibold text-primary mb-2">
                      {sec.heading}
                    </h4>
                    <ul className="space-y-2 list-disc list-outside ml-5 text-sm sm:text-[0.96rem] text-base-content/85 leading-relaxed">
                      {sec.points.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Outreach & Engagement */}
      <section>
        <h2 className="academic-section-title font-serif-academic text-xl text-primary">
          {content.sections.outreachTitle}
        </h2>
        <div className="space-y-4">
          {content.outreach.map((item, idx) => (
            <article
              key={idx}
              className="py-3.5 border-b border-base-300/80 last:border-b-0 flex flex-col sm:flex-row sm:items-start justify-between gap-2"
            >
              <div className="max-w-2xl">
                <h3 className="font-serif-academic text-base sm:text-lg font-semibold text-base-content">
                  {item.role}
                </h3>
                <p className="font-ui text-xs sm:text-sm text-primary/90 font-medium mt-0.5">
                  {item.organization}
                </p>
                <p className="mt-1.5 text-sm text-base-content/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <span className="font-ui text-xs sm:text-sm font-medium text-base-content/65 shrink-0">
                {item.period}
              </span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
