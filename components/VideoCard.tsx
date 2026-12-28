"use client";

import { useState } from "react";
import type { Video } from "@/content/data";

export function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  const patterns = [
    /(?:youtube\.com\/watch\?(?:.*&)?v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = trimmed.match(pattern);
    if (match?.[1]) return match[1];
  }
  return null;
}

interface VideoCardProps {
  video: Video;
  videoId: string;
}

export default function VideoCard({ video, videoId }: VideoCardProps) {
  const [playing, setPlaying] = useState(false);

  const thumbUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;

  return (
    <article className="hover-card group bg-white border border-[#E2DBD4] rounded-[24px] overflow-hidden flex flex-col justify-between min-w-0">
      <div className="relative aspect-video bg-ink overflow-hidden">
        {playing ? (
          <iframe
            className="w-full h-full border-0"
            src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${video.title}`}
            className="w-full h-full p-0 border-0 bg-transparent cursor-pointer relative block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumbUrl}
              alt={video.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-200 ease-out group-hover:scale-105"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-ink/25 flex items-center justify-center"
            >
              <span className="w-14 h-14 rounded-full bg-orange text-ink border-b-[3px] border-[#D68200] flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="7 4 20 12 7 20 7 4" />
                </svg>
              </span>
            </span>
          </button>
        )}
      </div>

      <div className="p-5 flex flex-col justify-between gap-3 flex-1">
        <div>
          <span className="inline-block bg-card-grey text-ink text-xs font-bold px-2.5 py-1 rounded-full mb-2">
            {video.class === "X" ? "Class 10" : "Class 9"}
          </span>
          <h3 className="text-xl text-ink mb-1">{video.title}</h3>
          <p className="text-sm text-[#5A534D] m-0">{video.chapter}</p>
        </div>

        <div>
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener"
            className="text-deep-teal font-bold underline underline-offset-4 text-sm"
          >
            Open on YouTube &rarr;
          </a>
        </div>
      </div>
    </article>
  );
}
