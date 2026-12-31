import Link from "next/link";
import BentoStats from "@/components/BentoStats";
import FinderBar from "@/components/FinderBar";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ResourceTabs from "@/components/ResourceTabs";
import VideosSection from "@/components/VideosSection";
import {
  cbseAcademicUrl,
  cbseSamplePapers2026,
  channelUrl,
  chapters,
  links as ownerLinks,
  notes,
  officialBookPage,
  papers,
  videos,
  type Link as LinkItem,
} from "@/content/data";

function isValidUrl(url: string): boolean {
  return Boolean(url && url.trim() !== "" && !(url.startsWith("[") && url.endsWith("]")));
}

export default function HomePage() {
<<<<<<< HEAD
=======
  const hasChannel = isValidUrl(channelUrl);

>>>>>>> de74c42e4e1eff1c5ed6f8d16aa6312f680b974e
  const builtInLinks: LinkItem[] = [
    {
      title: "NCERT Textbooks (Class IX Maths)",
      description: "Official NCERT textbook portal for Ganita Manjari.",
      url: officialBookPage,
      category: "Official NCERT",
    },
    {
<<<<<<< HEAD
      title: "NCERT Textbooks (Class X Maths)",
      description: "Official NCERT textbook portal for Class X Mathematics.",
      url: officialClass10BookPage,
      category: "Official NCERT",
    },
    {
=======
>>>>>>> de74c42e4e1eff1c5ed6f8d16aa6312f680b974e
      title: "CBSE Academic",
      description: "Official CBSE curriculum, circulars, and academic resources.",
      url: cbseAcademicUrl,
      category: "Official CBSE",
    },
    {
      title: "CBSE Class 10 Sample Papers (2026–27)",
      description: "Official Class X sample question papers and marking schemes.",
      url: cbseSamplePapers2026,
      category: "Official CBSE",
    },
  ];

  if (hasChannel) {
    builtInLinks.push({
      title: "Study Setu YouTube Channel",
      description: "Watch video lessons and chapter explanations.",
      url: channelUrl,
      category: "YouTube",
    });
  }

  const allLinks = [...builtInLinks, ...ownerLinks];

  const uniqueClassesCount = new Set([
    ...chapters.map((c) => c.class),
    ...notes.map((n) => n.class),
    ...papers.map((p) => p.class),
    ...videos.map((v) => v.class),
  ]).size;

  return (
    <>
      <Header />

      <main id="main-content" className="max-w-[1100px] mx-auto px-4">
        <Hero latestVideoTitle={videos[0]?.title} />

        <FinderBar />

        {/* "Everything in one place": Three grey cards */}
        <section className="mt-14" aria-labelledby="everything-heading">
          <div className="mb-5">
            <h2 id="everything-heading" className="text-4xl mb-1">
              Everything in one place
            </h2>
            <p className="text-[#5A534D] m-0">
              Pick what you need and jump straight to studying.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="#class-9"
              className="hover-card bg-card-grey rounded-[24px] p-6 flex flex-col justify-between gap-4 no-underline text-ink"
            >
              <div>
                <span className="card-doodle inline-block text-teal mb-3" aria-hidden="true">
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                  </svg>
                </span>
                <h3 className="text-2xl mb-1">
                  <span className="bg-orange/40 px-1 rounded">NCERT</span> Book
                </h3>
                <p className="text-sm text-[#5A534D] m-0">
                  All 14 Class 9 Maths chapters linked directly to NCERT.
                </p>
              </div>
              <span className="card-arrow self-end text-xl font-bold text-deep-teal" aria-hidden="true">
                &rarr;
              </span>
            </Link>

            <Link
              href="#c9-notes"
              className="hover-card bg-card-grey rounded-[24px] p-6 flex flex-col justify-between gap-4 no-underline text-ink"
            >
              <div>
                <span className="card-doodle inline-block text-teal mb-3" aria-hidden="true">
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                  </svg>
                </span>
                <h3 className="text-2xl mb-1">
                  Chapter <span className="bg-orange/40 px-1 rounded">Notes</span>
                </h3>
                <p className="text-sm text-[#5A534D] m-0">
                  Clean revision sheets and formula summaries by chapter.
                </p>
              </div>
              <span className="card-arrow self-end text-xl font-bold text-deep-teal" aria-hidden="true">
                &rarr;
              </span>
            </Link>

            <Link
              href="#c9-papers"
              className="hover-card bg-card-grey rounded-[24px] p-6 flex flex-col justify-between gap-4 no-underline text-ink"
            >
              <div>
                <span className="card-doodle inline-block text-teal mb-3" aria-hidden="true">
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="4" y="3" width="16" height="18" rx="3" />
                    <line x1="8" y1="8" x2="16" y2="8" />
                    <line x1="8" y1="12" x2="16" y2="12" />
                    <line x1="8" y1="16" x2="12" y2="16" />
                  </svg>
                </span>
                <h3 className="text-2xl mb-1">
                  Question <span className="bg-orange/40 px-1 rounded">Papers</span>
                </h3>
                <p className="text-sm text-[#5A534D] m-0">
                  Practice papers for Class 9 and sample papers for Class 10.
                </p>
              </div>
              <span className="card-arrow self-end text-xl font-bold text-deep-teal" aria-hidden="true">
                &rarr;
              </span>
            </Link>
          </div>
        </section>

        {/* Class 9 Section (Ready) */}
        <section id="class-9" className="mt-14" aria-labelledby="class-9-heading">
          <div className="mb-5">
            <div className="flex items-center gap-3 mb-1">
              <h2 id="class-9-heading" className="text-4xl m-0">
                Class 9
              </h2>
              <span className="inline-block bg-teal text-white text-xs font-bold px-3 py-1 rounded-full">
                Ready
              </span>
            </div>
            <p className="text-[#5A534D] m-0">
              NCERT Mathematics chapters, notes, and school/practice question papers.
            </p>
          </div>

          <ResourceTabs
            classLevel="IX"
            chapters={chapters.filter((c) => c.class === "IX")}
            notes={notes}
            papers={papers}
          />
        </section>

        {/* Class 10 Section (Teal block with orange "Sessions coming soon" badge) */}
        <section
          id="class-10"
          className="mt-14 bg-teal text-white rounded-[24px] p-6 md:p-8"
          aria-labelledby="class-10-heading"
        >
          <div className="mb-6">
            <span className="inline-block bg-orange text-ink text-xs font-bold px-3.5 py-1 rounded-full mb-2">
              Sessions coming soon
            </span>
            <h2 id="class-10-heading" className="text-4xl text-white mb-1">
              Class 10
            </h2>
            <p className="text-white/90 max-w-xl m-0">
              Class 10 sessions are on the way. Notes, practice papers, and official CBSE sample papers are listed below.
            </p>
          </div>

          <ResourceTabs
            classLevel="X"
            chapters={chapters.filter((c) => c.class === "X")}
            notes={notes}
            papers={papers}
          />
        </section>

        {/* Bento Strip (Student image + dynamic real-fact orange tiles) */}
        <BentoStats
          chapterCount={chapters.length}
          classCount={uniqueClassesCount}
          videoCount={videos.length}
          noteCount={notes.length}
          paperCount={papers.length}
        />

        {/* Videos Section */}
        <VideosSection videos={videos} />

        {/* Direct Links Section */}
        <section id="links" className="mt-14" aria-labelledby="links-heading">
          <div className="mb-5">
            <h2 id="links-heading" className="text-4xl mb-1">
              Direct Links
            </h2>
            <p className="text-[#5A534D] m-0">
              Official NCERT and CBSE portals plus helpful study links.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {allLinks.map((item, idx) => (
              <article
                key={`${item.title}-${idx}`}
                className="hover-card bg-white border border-[#E2DBD4] rounded-[24px] p-5 flex flex-col justify-between gap-4 min-w-0"
              >
                <div>
                  <span className="inline-block bg-card-grey text-ink text-xs font-bold px-2.5 py-1 rounded-full mb-2">
                    {item.category}
                  </span>
                  <h3 className="text-xl text-ink mb-1">{item.title}</h3>
                  <p className="text-sm text-[#5A534D] m-0">{item.description}</p>
                </div>

                <div>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener"
                    className="btn-primary !min-h-[42px] !py-2 !px-4 text-sm"
                  >
                    Open link
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
