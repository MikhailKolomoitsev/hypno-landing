'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';

/** Thumbnail until clicked: no YouTube JavaScript on page load. */
export default function LiteYouTube({ id, title, priority }: { id: string; title: string; priority?: boolean }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`▶ ${title}`} className="group absolute inset-0 cursor-pointer focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white">
          <Image src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" fill unoptimized priority={priority} fetchPriority={priority ? 'high' : undefined} className="object-cover" />
          <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/10">
            <span className="flex size-14 items-center justify-center rounded-full bg-white/95 text-accent">
              <Play aria-hidden className="size-6 translate-x-0.5 fill-current" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
