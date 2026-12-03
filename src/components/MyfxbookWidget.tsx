'use client';

import { useCallback, useState } from 'react';

const chartUrl = 'https://widgets.myfxbook.com/widgets/11928842/large.jpg';
const profileUrl = 'https://www.myfxbook.com/members/GoldenBull_net/goldenbull-net/11928842';

export default function MyfxbookWidget({ alt, unavailable, linkLabel }: {
  alt: string;
  unavailable: string;
  linkLabel: string;
}) {
  const [failed, setFailed] = useState(false);
  const checkImage = useCallback((image: HTMLImageElement | null) => {
    // Handle an image that failed before the static page hydrated.
    if (image?.complete && image.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <div className="bg-[#1A1A2E] rounded-xl p-3 sm:p-6 border border-gray-700">
      {failed ? (
        <p role="status" className="text-gray-400 text-sm mb-4">{unavailable}</p>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- Myfxbook serves and refreshes the official chart; this site is a static export.
        <img
          ref={checkImage}
          src={chartUrl}
          alt={alt}
          width={430}
          height={215}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="mx-auto mb-4 h-auto w-full max-w-[540px] rounded-md"
        />
      )}
      <a
        href={profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex text-[#D4AF37] hover:text-[#FFD700] transition-colors"
      >
        {linkLabel}
      </a>
    </div>
  );
}