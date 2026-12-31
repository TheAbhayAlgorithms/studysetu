import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { class10SamplePapers2026 } from "@/content/data";

export const metadata: Metadata = {
  title: "Class 10 Sample Papers (2026–27) — StudySetu",
  description:
    "Official CBSE Class 10 Sample Question Papers and Marking Schemes (2026–27) for English, Hindi, Science, Social Science, and Mathematics.",
};

export default function Class10SamplePapersPage() {
  return (
    <>
      <Header />

      <main id="main-content" className="max-w-[1100px] mx-auto px-4 py-10">
        <div className="mb-6">
          <Link
            href="/#links"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-teal no-underline hover:underline"
          >
            &larr; Back to Direct Links
          </Link>
        </div>

        <div className="mb-8">
          <span className="inline-block bg-card-grey text-ink text-xs font-bold px-3 py-1 rounded-full mb-3">
            Official CBSE &bull; 2026&ndash;27
          </span>
          <h1 className="text-4xl sm:text-5xl text-ink mb-2">
            CBSE Class 10 Sample Papers
          </h1>
          <p className="text-[#5A534D] max-w-2xl m-0">
            Official CBSE Sample Question Papers (SQP) and Marking Schemes (MS) for English, Hindi, Science, Social Science, and Mathematics.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {class10SamplePapers2026.map((item) => (
            <article
              key={item.code}
              className="hover-card bg-white border border-[#E2DBD4] rounded-[24px] p-5 flex flex-col justify-between gap-5 min-w-0"
            >
              <div>
                <span className="inline-block bg-card-grey text-ink text-xs font-bold px-2.5 py-1 rounded-full mb-2">
                  Code {item.code}
                </span>
                <h2 className="text-xl text-ink m-0">{item.subject}</h2>
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={item.sqpUrl}
                  target="_blank"
                  rel="noopener"
                  className="btn-primary !min-h-[42px] !py-2 !px-4 text-sm"
                >
                  Sample Paper
                </a>
                <a
                  href={item.msUrl}
                  target="_blank"
                  rel="noopener"
                  className="btn-secondary !min-h-[42px] !py-2 !px-4 text-sm"
                >
                  Marking Scheme
                </a>
              </div>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}
