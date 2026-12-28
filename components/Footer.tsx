import { channelUrl } from "@/content/data";

function isValidUrl(url: string): boolean {
  return Boolean(url && url.trim() !== "" && !(url.startsWith("[") && url.endsWith("]")));
}

export default function Footer() {
  const hasChannel = isValidUrl(channelUrl);

  return (
    <footer className="mt-14 py-8 border-t border-[#E2DBD4] text-center text-[#5A534D] text-sm">
      <div className="max-w-[1100px] mx-auto px-4 flex flex-col items-center gap-1.5">
        <p className="m-0">
          <strong className="text-ink">Study Setu</strong> &middot;{" "}
          {hasChannel ? (
            <a
              href={channelUrl}
              target="_blank"
              rel="noopener"
              className="text-deep-teal font-bold underline underline-offset-4"
            >
              YouTube Channel
            </a>
          ) : (
            <span>YouTube Channel (add link in content/data.ts)</span>
          )}
        </p>
        <p className="m-0">NCERT books are the property of NCERT.</p>
      </div>
    </footer>
  );
}
