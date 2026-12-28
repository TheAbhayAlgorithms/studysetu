import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-cream flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full bg-card-grey rounded-[24px] p-8 text-center">
        <div className="mx-auto mb-4 w-16 h-16 rounded-2xl bg-teal text-white flex items-center justify-center">
          <svg
            width="34"
            height="34"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
          </svg>
        </div>
        <h1 className="text-4xl mb-2">Page not found</h1>
        <p className="text-[#5A534D] mb-6">
          That study page isn&apos;t here. Head back to Study Setu to find your chapters, notes, and papers.
        </p>
        <Link href="/" className="btn-primary">
          Back to Study Setu
        </Link>
      </div>
    </main>
  );
}
