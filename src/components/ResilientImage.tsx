import { useEffect, useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  eager?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  eager = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  // Reset error state whenever src changes (e.g. stepping through lightbox slides)
  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EAF4FF] via-[#dceeff] to-[#c7e3ff] p-6 text-center text-[#0B1F46]/70"
      >
        <ImageIcon className="h-8 w-8 text-[#1769D2]/60 mb-2" />
        <span className="text-xs font-medium">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : 'auto'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
