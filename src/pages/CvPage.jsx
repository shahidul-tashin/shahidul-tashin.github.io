import { Download, Printer } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { siteConfig } from '../data/siteData';

export default function CvPage() {
  const { content } = useApp();

  return (
    <div className="space-y-12">
      {/* Header + Actions */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-base-300 pb-5">
        <div>
          <h1 className="font-serif-academic text-3xl font-bold text-primary">
            {content.sections.cvPageTitle}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-base-content/75">
            {content.sections.cvPageSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-ui no-print shrink-0">
          <button
            type="button"
            onClick={() => window.print()}
            className="btn btn-sm btn-outline border-base-300 text-base-content/80 hover:border-primary hover:text-primary gap-1.5"
          >
            <Printer className="w-4 h-4" />
            {content.sections.printCv}
          </button>
          <a
            href={siteConfig.cvPdfPath}
            download
            className="btn btn-sm btn-primary text-primary-content gap-1.5"
          >
            <Download className="w-4 h-4" />
            {content.sections.downloadPdf}
          </a>
        </div>
      </section>

      {/* Education */}
      <section>
        <h2 className="academic-section-title font-serif-academic text-xl text-primary">
          {content.sections.educationTitle}
        </h2>
        <div className="space-y-6">
          {content.education.map((edu, idx) => (
            <article key={idx} className="pb-5 border-b border-base-300/80 last:border-b-0 last:pb-0">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="font-serif-academic text-lg font-semibold text-base-content">
                  {edu.institution}
                </h3>
                <span className="font-ui text-xs sm:text-sm font-medium text-primary shrink-0">
                  {edu.period}
                </span>
              </div>

              <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                <p className="italic text-base text-base-content/90">{edu.degree}</p>
                <span className="font-ui text-xs font-semibold px-2.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                  CGPA: {edu.cgpa}
                </span>
              </div>

              <div className="mt-2.5 space-y-1.5 text-sm text-base-content/80 leading-relaxed">
                <p>
                  <strong className="font-semibold text-base-content">{content.sections.thesisLabel}:</strong>{' '}
                  {edu.thesis}
                </p>
                <p>
                  <strong className="font-semibold text-base-content">{content.sections.advisorLabel}:</strong>{' '}
                  {edu.advisor}
                </p>
                <p>
                  <strong className="font-semibold text-base-content">{content.sections.courseworkLabel}:</strong>{' '}
                  {edu.coursework}
                </p>
                {edu.prerequisites && (
                  <p>
                    <strong className="font-semibold text-base-content">
                      {content.sections.prerequisitesLabel}:
                    </strong>{' '}
                    {edu.prerequisites}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Research Experience */}
      <section>
        <h2 className="academic-section-title font-serif-academic text-xl text-primary">
          {content.sections.researchExpTitle}
        </h2>
        <div className="space-y-5">
          {content.researchProjects.slice(0, 2).map((item, idx) => (
            <article key={idx} className="pb-4 border-b border-base-300/80 last:border-b-0 last:pb-0">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="font-serif-academic text-base sm:text-lg font-semibold text-base-content">
                  {item.role}
                </h3>
                <span className="font-ui text-xs sm:text-sm font-medium text-primary shrink-0">
                  {item.period}
                </span>
              </div>
              <p className="text-sm italic text-base-content/75 mt-0.5">
                {item.institution} · {item.location}
              </p>
              <ul className="mt-2.5 space-y-1.5 list-disc list-outside ml-5 text-sm text-base-content/85 leading-relaxed">
                {item.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Professional Experience */}
      <section>
        <h2 className="academic-section-title font-serif-academic text-xl text-primary">
          {content.sections.professionalExpTitle}
        </h2>
        <div className="space-y-4">
          {content.professionalExperience.map((exp, idx) => (
            <article key={idx} className="pb-4 border-b border-base-300/80 last:border-b-0 last:pb-0">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="font-serif-academic text-base sm:text-lg font-semibold text-base-content">
                  {exp.role}
                </h3>
                <span className="font-ui text-xs sm:text-sm font-medium text-primary shrink-0">
                  {exp.period}
                </span>
              </div>
              <p className="text-sm italic text-base-content/75 mt-0.5">
                {exp.organization} · {exp.location}
              </p>
              <p className="mt-2 text-sm text-base-content/85 leading-relaxed">{exp.summary}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Honors & Awards */}
      <section>
        <h2 className="academic-section-title font-serif-academic text-xl text-primary">
          {content.sections.honorsTitle}
        </h2>
        <ul className="space-y-3">
          {content.honors.map((honor, idx) => (
            <li
              key={idx}
              className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
            >
              <div>
                <p className="font-serif-academic text-base font-semibold text-base-content">
                  {honor.title}
                </p>
                <p className="text-sm text-base-content/70">{honor.organization}</p>
              </div>
              <span className="font-ui text-xs sm:text-sm font-medium text-primary shrink-0">
                {honor.date}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Technical & Research Skills */}
      <section>
        <h2 className="academic-section-title font-serif-academic text-xl text-primary">
          {content.sections.skillsTitle}
        </h2>
        <div className="space-y-2.5 text-sm">
          {content.skills.map((skill) => (
            <p key={skill.category} className="leading-relaxed text-base-content/85">
              <strong className="font-semibold text-base-content">{skill.category}:</strong>{' '}
              {skill.items.join(', ')}.
            </p>
          ))}
        </div>
      </section>
    </div>
  );
}
