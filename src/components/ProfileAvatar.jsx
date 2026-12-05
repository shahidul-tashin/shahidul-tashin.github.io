import { useState } from 'react';
import { siteConfig } from '../data/siteData';

/**
 * Circular academic headshot component.
 * Automatically renders `/public/profile.jpg` when available,
 * and falls back to a refined scholarly monogram silhouette if not yet added.
 */
export default function ProfileAvatar({ name }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="shrink-0">
      <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-2 border-primary/25 bg-base-200 shadow-sm flex items-center justify-center">
        {!imgError ? (
          <img
            src={siteConfig.profileImage}
            alt={name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-primary/10 to-primary/20 text-primary select-none"
            aria-label={name}
          >
            <svg
              className="w-16 h-16 opacity-80"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="8.5" r="4" />
              <path d="M4.5 20.5c1.5-3.8 4.4-5.5 7.5-5.5s6 1.7 7.5 5.5" />
            </svg>
            <span className="font-serif-academic text-xs font-semibold tracking-widest uppercase mt-1 opacity-85">
              M.S.I.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
