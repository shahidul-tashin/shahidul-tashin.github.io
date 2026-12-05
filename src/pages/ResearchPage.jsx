import { useApp } from '../context/AppContext';

export default function ResearchPage() {
  const { content } = useApp();

  return (
    <div className="space-y-12">
      {/* Page Header */}
      <section>
        <h1 className="font-serif-academic text-3xl font-bold text-primary">
          {content.sections.researchPageTitle}
        </h1>
        <p className="mt-2 text-base text-base-content/75 leading-relaxed">
          {content.sections.researchPageSubtitle}
        </p>
      </section>

      {/* Research Interests Tags */}
      <section>
        <h2 className="academic-section-title font-serif-academic text-xl text-primary">
          {content.sections.researchInterests}
        </h2>
        <div className="flex flex-wrap gap-2">
          {content.researchInterests.map((interest) => (
            <span
              key={interest}
              className="font-ui text-xs sm:text-sm px-3 py-1.5 rounded-md bg-primary/8 text-primary border border-primary/20 font-medium"
            >
              {interest}
            </span>
          ))}
        </div>
      </section>

      {/* Detailed Research Projects */}
      <section>
        <h2 className="academic-section-title font-serif-academic text-xl text-primary">
          {content.sections.currentResearchTitle}
        </h2>
        <div className="space-y-8">
          {content.researchProjects.map((project, idx) => (
            <article
              key={idx}
              className="p-5 sm:p-6 rounded-lg border border-base-300 bg-base-200/40"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3 className="font-serif-academic text-lg sm:text-xl font-semibold text-base-content">
                  {project.title}
                </h3>
                <span className="font-ui text-xs sm:text-sm font-medium text-primary shrink-0">
                  {project.period}
                </span>
              </div>

              <p className="mt-1 font-ui text-xs sm:text-sm text-base-content/75">
                <span className="font-medium text-base-content">{project.role}</span> · {project.institution}
              </p>

              <p className="mt-1 font-ui text-xs sm:text-sm text-base-content/70">
                <span className="font-medium">{content.sections.advisorLabel}:</span> {project.advisor}
              </p>

              <ul className="mt-4 space-y-2 list-disc list-outside ml-5 text-sm sm:text-[0.96rem] text-base-content/85 leading-relaxed">
                {project.highlights.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-ui text-[11px] px-2.5 py-0.5 rounded bg-base-100 border border-base-300 text-base-content/75"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Technical & Research Skills */}
      <section>
        <h2 className="academic-section-title font-serif-academic text-xl text-primary">
          {content.sections.skillsTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {content.skills.map((group) => (
            <div
              key={group.category}
              className="p-4 rounded-lg border border-base-300 bg-base-100"
            >
              <h3 className="font-ui text-xs uppercase tracking-wider font-semibold text-primary mb-2.5">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="font-ui text-xs px-2.5 py-1 rounded bg-base-200 text-base-content/85 border border-base-300/70"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
