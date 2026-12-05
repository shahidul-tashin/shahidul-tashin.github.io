import { useState } from 'react';
import { Check, Code2, Copy, FileText, Quote } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function PublicationItem({ pub, showSummary = false }) {
  const { content } = useApp();
  const [showBibtex, setShowBibtex] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(pub.bibtex);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setShowBibtex(true);
    }
  };

  return (
    <article className="py-4 first:pt-1 border-b border-base-300/80 last:border-b-0">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="font-serif-academic text-base sm:text-[1.06rem] font-semibold leading-snug text-base-content">
          {pub.title}
        </h3>
        <span
          className={`font-ui text-[11px] uppercase tracking-wider px-2 py-0.5 rounded border shrink-0 ${
            pub.status === 'published'
              ? 'border-primary/30 bg-primary/10 text-primary font-medium'
              : 'border-base-300 bg-base-200 text-base-content/70'
          }`}
        >
          {pub.status === 'published' ? content.sections.statusPublished : content.sections.statusInPrep}
        </span>
      </div>

      {/* Authors list with user's name highlighted in bold */}
      <p className="mt-1.5 text-sm text-base-content/85 leading-relaxed">
        {pub.authors.map((author, idx) => (
          <span key={author}>
            {author === pub.highlightAuthor ? (
              <strong className="font-semibold text-base-content underline decoration-primary/40 underline-offset-2">
                {author}
              </strong>
            ) : (
              author
            )}
            {idx < pub.authors.length - 1 ? ', ' : ''}
          </span>
        ))}
      </p>

      {/* Venue */}
      <p className="mt-1 text-sm italic text-base-content/70">{pub.venue}</p>

      {showSummary && pub.summary && (
        <p className="mt-2 text-sm text-base-content/80 leading-relaxed">{pub.summary}</p>
      )}

      {/* Action Buttons: PDF, Code, BibTeX */}
      <div className="mt-3 flex flex-wrap items-center gap-2 font-ui">
        {pub.pdfUrl ? (
          <a
            href={pub.pdfUrl}
            target={pub.pdfUrl === '#' ? undefined : '_blank'}
            rel="noopener noreferrer"
            className="btn btn-xs btn-outline border-primary/40 text-primary hover:bg-primary hover:text-primary-content hover:border-primary gap-1 font-medium"
          >
            <FileText className="w-3.5 h-3.5" />
            {content.sections.pdfLabel}
          </a>
        ) : (
          <span
            className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded border border-base-300 text-base-content/45 cursor-default"
            title="PDF available upon submission"
          >
            <FileText className="w-3 h-3" />
            {content.sections.pdfLabel}
          </span>
        )}

        {pub.codeUrl && (
          <a
            href={pub.codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-xs btn-outline border-primary/40 text-primary hover:bg-primary hover:text-primary-content hover:border-primary gap-1 font-medium"
          >
            <Code2 className="w-3.5 h-3.5" />
            {content.sections.codeLabel}
          </a>
        )}

        {pub.bibtex && (
          <button
            type="button"
            onClick={() => setShowBibtex((prev) => !prev)}
            className="btn btn-xs btn-ghost border border-base-300 text-base-content/75 hover:border-primary hover:text-primary gap-1 font-medium"
          >
            <Quote className="w-3 h-3" />
            {content.sections.copyBibtex}
          </button>
        )}
      </div>

      {/* Expandable BibTeX box */}
      {showBibtex && pub.bibtex && (
        <div className="mt-3 p-3 rounded-md bg-base-200 border border-base-300 relative">
          <button
            type="button"
            onClick={handleCopyBibtex}
            className="btn btn-xs btn-ghost absolute top-2 right-2 font-ui text-primary gap-1"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? content.sections.copied : 'Copy'}
          </button>
          <pre className="text-xs font-mono text-base-content/85 overflow-x-auto pr-16 whitespace-pre-wrap">
            {pub.bibtex}
          </pre>
        </div>
      )}
    </article>
  );
}
