import { useState } from 'react';

interface CertificateImagesProps {
  title: string;
  images: string[];
}

/**
 * Thumbnails for a certification card. Each opens the full image in a new tab.
 * Images that fail to load (e.g. file not added yet) are hidden, and the row
 * disappears entirely if none load.
 */
export function CertificateImages({ title, images }: CertificateImagesProps) {
  const [failed, setFailed] = useState<string[]>([]);
  const visible = images.filter((src) => !failed.includes(src));

  if (visible.length === 0) {
    return null;
  }

  return (
    <div className="mt-3 flex flex-wrap gap-3">
      {visible.map((src, i) => (
        <a
          key={src}
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="block overflow-hidden rounded-md border border-[#E4E4E7] bg-[#F4F4F5] transition-shadow duration-150 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          aria-label={`Open ${title} certificate${visible.length > 1 ? ` ${i + 1}` : ''} in a new tab`}
        >
          <img
            src={src}
            alt={`${title} certificate${visible.length > 1 ? ` ${i + 1}` : ''}`}
            loading="lazy"
            onError={() => setFailed((prev) => [...prev, src])}
            className="h-24 w-36 object-cover sm:h-28 sm:w-40"
          />
        </a>
      ))}
    </div>
  );
}
