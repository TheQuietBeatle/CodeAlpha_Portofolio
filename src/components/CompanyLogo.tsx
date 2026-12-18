import { useState } from 'react';

interface CompanyLogoProps {
  company: string;
  logo?: string;
}

const SKIP_WORDS = new Set(['for', 'and', 'of', 'the', '&']);

function getInitials(company: string): string {
  const words = company
    .split(/\s+/)
    .filter((word) => word.length > 0 && !SKIP_WORDS.has(word.toLowerCase()));
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export function CompanyLogo({ company, logo }: CompanyLogoProps) {
  const [failed, setFailed] = useState(false);

  if (!logo || failed) {
    return (
      <div
        role="img"
        aria-label={`${company} logo`}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#F4F4F5] font-display text-xs font-bold tracking-tight text-[#3F3F46] md:h-12 md:w-12 md:text-sm"
      >
        {getInitials(company)}
      </div>
    );
  }

  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E4E4E7] bg-white p-[6px] md:h-12 md:w-12">
      <img
        src={logo}
        alt={`${company} logo`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-contain"
      />
    </div>
  );
}
