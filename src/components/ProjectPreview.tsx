import { useState } from 'react';

interface ProjectPreviewProps {
  title: string;
  image: string;
}

/**
 * Displays a project screenshot when `image` is provided in src/data.ts.
 * Renders nothing if the image fails to load so no duplicate header or empty box appears.
 */
export function ProjectPreview({ title, image }: ProjectPreviewProps) {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return null;
  }

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#E4E4E7] bg-[#F4F4F5]">
      <img
        src={image}
        alt={`Screenshot of ${title}`}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImageError(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
