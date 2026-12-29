import Link from "next/link";
import { channelUrl } from "@/content/data";

interface EmptyStateProps {
  title?: string;
  message?: string;
}

function isValidUrl(url: string): boolean {
  return Boolean(
    url && url.trim() !== "" && !(url.startsWith("[") && url.endsWith("]"))
  );
}

export default function EmptyState({
  title = "Uploading soon",
  message = "We are preparing this section. Check back soon or watch lessons on YouTube.",
}: EmptyStateProps) {
  const hasChannel = isValidUrl(channelUrl);

  return (
    <div className="col-span-full bg-card-grey text-ink rounded-[24px] py-9 px-5 text-center">
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="mx-auto mb-3"
      >
        <circle
          cx="32"
          cy="32"
          r="28"
          fill="#FBF7F4"
          stroke="#E2DBD4"
          strokeWidth="2"
        />
        <rect
          x="20"
          y="20"
          width="24"
          height="26"
          rx="4"
          fill="#FF9D02"
          stroke="#25211E"
          strokeWidth="2"
        />
        <line
          x1="25"
          y1="28"
          x2="39"
          y2="28"
          stroke="#25211E"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="25"
          y1="34"
          x2="35"
          y2="34"
          stroke="#25211E"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle
          cx="44"
          cy="44"
          r="9"
          fill="#2B7E76"
          stroke="#FBF7F4"
          strokeWidth="2"
        />
        <path
          d="M44 40V45M44 47.5H44.01"
          stroke="#FBF7F4"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <h3 className="text-2xl mb-1 text-ink">{title}</h3>
      <p className="text-[#5A534D] max-w-sm mx-auto mb-4 text-sm">{message}</p>

      {hasChannel ? (
        <a
          href={channelUrl}
          target="_blank"
          rel="noopener"
          className="btn-primary !min-h-[44px] !py-2 !px-4 text-sm"
        >
          Visit YouTube channel
        </a>
      ) : (
        <Link
          href="#videos"
          className="btn-primary !min-h-[44px] !py-2 !px-4 text-sm"
        >
          Go to Videos
        </Link>
      )}
    </div>
  );
}
