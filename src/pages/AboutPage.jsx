import { Link } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { siteConfig } from '../data/siteData';
import ProfileAvatar from '../components/ProfileAvatar';
import PublicationItem from '../components/PublicationItem';
import {
  GitHubIcon,
  GoogleScholarIcon,
  LinkedInIcon,
  OrcidIcon,
  ResearchGateIcon,
} from '../components/AcademicIcons';

export default function AboutPage() {
  const { content } = useApp();
  const selectedPublications = content.publications.filter((p) => p.selected);

  const socialItems = [
    {
      label: 'Google Scholar',
      href: siteConfig.socialLinks.googleScholar,
      icon: GoogleScholarIcon,
    },
    {
      label: 'GitHub',
      href: siteConfig.socialLinks.github,
      icon: GitHubIcon,
    },
    {
      label: 'LinkedIn',
      href: siteConfig.socialLinks.linkedin,
      icon: LinkedInIcon,
    },
    {
      label: 'ORCID',
      href: siteConfig.socialLinks.orcid,
      icon: OrcidIcon,
    },
    {
      label: 'ResearchGate',
      href: siteConfig.socialLinks.researchGate,
      icon: ResearchGateIcon,
    },
    {
      label: 'Email',
      href: siteConfig.socialLinks.email,
      icon: Mail,
    },
  ];

  return (
    <div className="space-y-14">
      {/* ==================== HERO SECTION ==================== */}
      <section className="flex flex-col sm:flex-row items-center sm:items-start gap-8 sm:gap-10 pt-2">
        {/* Left: Circular Professional Headshot */}
        <ProfileAvatar name={content.hero.name} />

        {/* Right: Name, Title, Bio & Academic Icon Row */}
        <div className="flex-1 text-center sm:text-left">
          <h1 className="font-serif-academic text-xl sm:text-lg font-bold tracking-tight text-base-content">
            {content.hero.name}
          </h1>

          <div className="mt-2 space-y-0.5 font-serif-academic text-xs sm:text-[0.88rem] text-primary font-medium leading-snug">
            {(Array.isArray(content.hero.title)
              ? content.hero.title
              : [content.hero.title]
            ).map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs sm:text-sm font-ui text-base-content/65">
            <span className="inline-flex items-center gap-1.5 font-medium text-primary/90 bg-primary/8 px-2.5 py-0.5 rounded-full border border-primary/20">
              {content.hero.statusBadge}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {content.hero.location}
            </span>
          </div>

          {/* Bio Paragraphs */}
          <div className="mt-5 space-y-3 text-[0.98rem] sm:text-[1.02rem] leading-relaxed text-base-content/85 text-left">
            {content.hero.bio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Academic Profiles Icon Row */}
          <div className="mt-5 flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
            {socialItems.map(({ label, href, icon: Icon }) => {
              const isMail = href.startsWith("mailto:");
              return (
                <a
                  key={label}
                  href={href}
                  target={isMail ? undefined : "_blank"}
                  rel={isMail ? undefined : "noopener noreferrer"}
                  title={label}
                  aria-label={label}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-base-300 bg-base-100 text-primary hover:bg-primary hover:text-primary-content hover:border-primary transition-colors font-ui text-xs font-medium"
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== RESEARCH INTERESTS ==================== */}
      <section aria-labelledby="research-interests-heading">
        <h2
          id="research-interests-heading"
          className="academic-section-title font-serif-academic text-xl sm:text-2xl text-primary"
        >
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

      {/* ==================== NEWS ==================== */}
      <section aria-labelledby="news-heading">
        {/* <h2
          id="news-heading"
          className="academic-section-title font-serif-academic text-xl sm:text-2xl text-primary"
        >
          {content.sections.news}
        </h2> */}

        <h2
          id="news-heading"
          className="academic-section-title font-serif-academic text-xl sm:text-2xl text-primary flex items-center gap-2.5"
        >
          <span className="relative flex h-3 w-3" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
          </span>
          {content.sections.news}
        </h2>
        <ul className="space-y-3.5">
          {content.news.map((item, idx) => (
            <li
              key={idx}
              className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5"
            >
              <span className="font-ui text-xs sm:text-sm font-semibold text-primary sm:w-32 shrink-0">
                {item.date}
              </span>
              <p className="text-[0.95rem] sm:text-base text-base-content/85 leading-relaxed">
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* ==================== SELECTED PUBLICATIONS ==================== */}
      <section aria-labelledby="selected-publications-heading">
        <div className="flex items-baseline justify-between gap-4 border-b border-base-300 pb-2 mb-3">
          <h2
            id="selected-publications-heading"
            className="font-serif-academic text-xl sm:text-2xl font-semibold text-primary"
          >
            {content.sections.selectedPublications}
          </h2>
          <Link
            to="/publications"
            className="font-ui text-xs sm:text-sm text-primary hover:underline underline-offset-4 shrink-0"
          >
            {content.sections.viewAllPublications}
          </Link>
        </div>

        <div>
          {selectedPublications.map((pub) => (
            <PublicationItem key={pub.id} pub={pub} />
          ))}
        </div>
      </section>
    </div>
  );
}
