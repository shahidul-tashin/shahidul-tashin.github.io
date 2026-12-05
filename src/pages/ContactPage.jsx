import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { siteConfig } from '../data/siteData';
import {
  GitHubIcon,
  GoogleScholarIcon,
  LinkedInIcon,
  OrcidIcon,
  ResearchGateIcon,
} from '../components/AcademicIcons';

export default function ContactPage() {
  const { content } = useApp();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = siteConfig.socialLinks.email;
    }
  };

  const profiles = [
    { label: 'Google Scholar', href: siteConfig.socialLinks.googleScholar, icon: GoogleScholarIcon },
    { label: 'GitHub', href: siteConfig.socialLinks.github, icon: GitHubIcon },
    { label: 'LinkedIn', href: siteConfig.socialLinks.linkedin, icon: LinkedInIcon },
    { label: 'ORCID', href: siteConfig.socialLinks.orcid, icon: OrcidIcon },
    { label: 'ResearchGate', href: siteConfig.socialLinks.researchGate, icon: ResearchGateIcon },
  ];

  return (
    <div className="space-y-10">
      {/* Header */}
      <section>
        <h1 className="font-serif-academic text-3xl font-bold text-primary">
          {content.sections.contactPageTitle}
        </h1>
        <p className="mt-2 text-base text-base-content/75 leading-relaxed">
          {content.sections.contactPageSubtitle}
        </p>
      </section>

      {/* PhD Inquiry Highlight Box */}
      <section className="p-5 sm:p-6 rounded-lg border-l-4 border-l-primary border border-base-300 bg-base-200/50">
        <h2 className="font-serif-academic text-lg font-semibold text-primary">
          {content.contact.phdNoteTitle}
        </h2>
        <p className="mt-2 text-sm sm:text-base text-base-content/85 leading-relaxed">
          {content.contact.phdNoteBody}
        </p>
      </section>

      {/* Direct Contact Details */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 rounded-lg border border-base-300 bg-base-100 space-y-4">
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div className="min-w-0 flex-1">
              <p className="font-ui text-xs uppercase tracking-wider text-base-content/60 font-semibold">
                {content.contact.emailLabel}
              </p>
              <a
                href={siteConfig.socialLinks.email}
                className="font-ui text-sm sm:text-base text-primary hover:underline break-all"
              >
                {siteConfig.email}
              </a>
              <div className="mt-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn btn-xs btn-outline border-primary/40 text-primary hover:bg-primary hover:text-primary-content font-ui gap-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? content.sections.copied : content.sections.copyEmail}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 pt-3 border-t border-base-300/70">
            <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="font-ui text-xs uppercase tracking-wider text-base-content/60 font-semibold">
                {content.contact.phoneLabel}
              </p>
              <a
                href={`tel:${siteConfig.phone}`}
                className="font-ui text-sm sm:text-base text-base-content hover:text-primary"
              >
                {siteConfig.phone}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3 pt-3 border-t border-base-300/70">
            <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="font-ui text-xs uppercase tracking-wider text-base-content/60 font-semibold">
                {content.contact.locationLabel}
              </p>
              <p className="text-sm text-base-content/85 leading-relaxed">
                {content.contact.locationValue}
              </p>
            </div>
          </div>
        </div>

        {/* Academic Profiles Card */}
        <div className="p-5 rounded-lg border border-base-300 bg-base-100">
          <h2 className="font-ui text-xs uppercase tracking-wider text-base-content/60 font-semibold mb-4">
            {content.contact.profilesHeading}
          </h2>
          <div className="space-y-2.5 font-ui">
            {profiles.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3.5 py-2.5 rounded-md border border-base-300 hover:border-primary hover:bg-primary/5 text-base-content hover:text-primary transition-colors text-sm font-medium"
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-primary" />
                  {label}
                </span>
                <span className="text-xs text-base-content/50">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
