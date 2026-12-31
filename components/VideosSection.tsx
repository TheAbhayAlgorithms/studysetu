"use client";

import { useMemo, useState } from "react";
import type { Video } from "@/content/data";
import { channelUrl } from "@/content/data";
import EmptyState from "./EmptyState";
import VideoCard, { extractYouTubeId } from "./VideoCard";

interface VideosSectionProps {
  videos: Video[];
}

function isValidUrl(url: string): boolean {
  return Boolean(
    url && url.trim() !== "" && !(url.startsWith("[") && url.endsWith("]"))
  );
}

export default function VideosSection({ videos }: VideosSectionProps) {
  const [filter, setFilter] = useState<"all" | "IX" | "X">("all");
  const hasChannel = isValidUrl(channelUrl);

  const validVideos = useMemo(() => {
    return videos
      .map((v) => ({ video: v, id: extractYouTubeId(v.url) }))
      .filter((entry): entry is { video: Video; id: string } => {
        if (!entry.id) return false;
        if (filter !== "all" && entry.video.class !== filter) return false;
        return true;
      });
  }, [videos, filter]);

  return (
    <section id="videos" className="mt-14" aria-labelledby="videos-heading">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div>
          <h2 id="videos-heading" className="text-4xl mb-1">
            Videos
          </h2>
          <p className="text-[#5A534D] m-0">
            Step-by-step explanations from our YouTube channel.
          </p>
        </div>

        {/* Keep one main action per section: show subtle text link when videos exist */}
        {validVideos.length > 0 && hasChannel && (
          <a
            href={channelUrl}
            target="_blank"
            rel="noopener"
            className="text-deep-teal font-bold underline underline-offset-4 text-sm min-h-[44px] inline-flex items-center"
          >
            Visit YouTube channel &rarr;
          </a>
        )}
      </div>

      {/* Filter chips (Selected = teal fill with tick) */}
      <div
        className="flex flex-wrap gap-2 mb-5"
        role="group"
        aria-label="Filter videos by class"
      >
        {(
          [
            { key: "all", label: "All" },
            { key: "IX", label: "Class 9" },
            { key: "X", label: "Class 10" },
          ] as const
        ).map((chip) => {
          const active = filter === chip.key;
          return (
            <button
              key={chip.key}
              type="button"
              onClick={() => setFilter(chip.key)}
              className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full font-bold text-sm cursor-pointer transition-colors duration-200 ${
                active
                  ? "bg-teal text-white"
                  : "bg-card-grey text-ink hover:bg-[#E4DFDA]"
              }`}
            >
              {active && <span aria-hidden="true">&#10003;</span>}
              {chip.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {validVideos.length === 0 ? (
          <EmptyState
            title="Videos coming soon"
            message="First lesson coming soon, subscribe to catch it."
          />
        ) : (
          validVideos.map(({ video, id }) => (
            <VideoCard key={`${id}-${video.title}`} video={video} videoId={id} />
          ))
        )}
      </div>
    </section>
  );
}
