import { useState } from "react";
import { Mail, MapPin, Building2 } from "lucide-react";
import { siteConfig } from "../data/siteData";
import { useApp } from "../context/AppContext";

export default function ProfileAvatar({ name }) {
  const [imgError, setImgError] = useState(false);
  const { lang } = useApp();

  return (
    <div className="shrink-0 w-52 sm:w-56 flex flex-col items-center sm:items-start">
      {/* 👇 CHANGE SIZE & SHAPE ON THIS LINE (see shape options below) */}
      <div className="w-52 h-60 sm:w-56 sm:h-64 rounded-xl overflow-hidden border border-base-300 bg-base-200 shadow-sm flex items-center justify-center">
        {!imgError ? (
          <img
            src={siteConfig.profileImage}
            alt={name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top"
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

      {/* 👇 SHORT INTRO & CONTACT ADDRESS UNDER THE IMAGE */}
      <div className="mt-4 w-full space-y-2 text-xs font-ui text-base-content/75 border-t border-base-300 pt-3 text-left">
        <p className="font-semibold text-base-content text-[13px]">
          {lang === "bn"
            ? "গ্র্যাজুয়েট রিসার্চ অ্যাসিস্ট্যান্ট"
            : "Graduate Research Assistant"}
        </p>

        <div className="flex items-start gap-2">
          <Building2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
          <span>
            {lang === "bn"
              ? "সিএসই বিভাগ, জাহাঙ্গীরনগর বিশ্ববিদ্যালয়"
              : "Dept. of CSE, Jahangirnagar University"}
          </span>
        </div>

        <div className="flex items-start gap-2">
          <MapPin className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
          <span>
            {lang === "bn"
              ? "সাভার, ঢাকা, বাংলাদেশ"
              : "Savar, Dhaka, Bangladesh"}
          </span>
        </div>

        <div className="flex items-start gap-2">
          <Mail className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
          <a
            href={siteConfig.socialLinks.email}
            className="text-primary hover:underline break-all"
          >
            {siteConfig.email}
          </a>
        </div>
      </div>
    </div>
  );
}
