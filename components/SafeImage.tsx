'use client';

import { useState } from 'react';
import Image, { type ImageProps } from 'next/image';
import { Camera } from 'lucide-react';

interface SafeImageProps extends Omit<ImageProps, 'onError'> {
  fallbackLabel?: string;
}

export default function SafeImage({
  fallbackLabel = 'Ivory Events Decor',
  alt,
  className = '',
  ...props
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FDECEC] via-[#FAFAF8] to-[#FEF6E0] p-6 text-center"
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-[#F26B6B] shadow-sm">
          <Camera className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="font-display text-lg font-semibold text-[#1F2937]">
          {fallbackLabel}
        </p>
      </div>
    );
  }

  return (
    <Image
      {...props}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
