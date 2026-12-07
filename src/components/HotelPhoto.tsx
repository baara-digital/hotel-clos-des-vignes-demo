import { useState } from 'react';
import { Landmark } from 'lucide-react';
import type { PhotoAsset } from '../data/hotelData';

interface HotelPhotoProps {
  photo: PhotoAsset;
  className?: string;
  hoverZoom?: boolean;
  kenBurns?: boolean;
  loading?: 'eager' | 'lazy';
}

export function HotelPhoto({
  photo,
  className = '',
  hoverZoom = false,
  kenBurns = false,
  loading = 'lazy',
}: HotelPhotoProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#12221F] ${className}`}>
      {hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#12221F] to-[#0B1614] border border-[#D4AF37]/25">
          <Landmark className="w-7 h-7 text-[#D4AF37]/75 mb-3" aria-hidden="true" />
          <span className="font-serif text-base text-[#D4AF37]">{photo.alt}</span>
          <span className="mt-2 text-xs tracking-widest uppercase text-[#F6F4EF]/70">
            Le Clos des Vignes · Amboise
          </span>
        </div>
      ) : (
        <div
          className={`w-full h-full ${
            hoverZoom
              ? 'transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]'
              : ''
          }`}
        >
          <div className={`w-full h-full ${kenBurns ? 'animate-ken-burns' : ''}`}>
            <img
              src={photo.src}
              alt={photo.alt}
              loading={loading}
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className="w-full h-full object-cover select-none pointer-events-none"
            />
          </div>
        </div>
      )}
    </div>
  );
}
