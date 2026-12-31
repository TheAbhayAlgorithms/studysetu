/**
 * Study Setu — Content Data File
 * ============================================================
 * Edit ONLY this file to add notes, question papers, videos,
 * and direct links. Save and run `npm run build` (or `npm run dev`).
 * ============================================================
 */

export type ClassLevel = "IX" | "X";

export interface Chapter {
  id: string; // Stable ID e.g. "class9-ch01", "class10-ch04"
  class: ClassLevel;
  subject: "Mathematics";
  book: "Ganita Manjari Part I" | "Ganita Manjari Part II" | "Mathematics";
  number: number;
  title: string;
  pdfUrl: string;
  notesUrl?: string; // Optional link to chapter notes
  videoUrl?: string; // Optional link to chapter video
}

export interface Note {
  class: ClassLevel;
  subject: string;
  chapter: number;
  title: string;
  type: "note";
  link: string; // Local file like "/notes/file.pdf" or Google Drive link
}

export interface Paper {
  class: ClassLevel;
  subject: string;
  year: string;
  title: string;
  type: "previous paper" | "sample paper" | "practice paper";
  link: string; // Local file like "/papers/file.pdf" or Google Drive link
}

export interface Video {
  title: string;
  class: ClassLevel;
  chapter: string;
  url: string; // Any YouTube URL: watch?v=..., youtu.be/..., or /shorts/...
}

export interface Link {
  title: string;
  description: string;
  url: string;
  category: string;
}

export interface SamplePaperSubject {
  subject: string;
  code: string;
  sqpUrl: string;
  msUrl: string;
}

// ------------------------------------------------------------
// 1. YOUR YOUTUBE CHANNEL LINK
// Example: "https://www.youtube.com/@StudySetuOfficial"
// ------------------------------------------------------------
export const channelUrl: string = "https://www.youtube.com/@StudySetuClass9-10";

// ------------------------------------------------------------
// 2. OFFICIAL PORTAL URLS
// ------------------------------------------------------------
export const officialBookPage = "https://ncert.nic.in/textbook.php?iemh1=2-8";
export const officialClass10BookPage = "https://ncert.nic.in/textbook.php?jemh1=0-14";
export const cbseAcademicUrl = "https://cbseacademic.nic.in/";
export const cbseSamplePapers2026 = "https://cbseacademic.nic.in/SQP_CLASSX_2026-27.html";

export const class10SamplePapers2026: SamplePaperSubject[] = [
  {
    subject: "English (Language & Literature)",
    code: "184",
    sqpUrl: "https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/EnglishL-SQP.pdf",
    msUrl: "https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/EnglishL-MS.pdf",
  },
  {
    subject: "English (Communicative)",
    code: "101",
    sqpUrl: "https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/EnglishComm-SQP.pdf",
    msUrl: "https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/EnglishComm-MS.pdf",
  },
  {
    subject: "Hindi Course A",
    code: "002",
    sqpUrl: "https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/HindiCourseA-SQP.pdf",
    msUrl: "https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/HindiCourseA-MS.pdf",
  },
  {
    subject: "Hindi Course B",
    code: "085",
    sqpUrl: "https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/HindiCourseB-SQP.pdf",
    msUrl: "https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/HindiCourseB-MS.pdf",
  },
  {
    subject: "Science",
    code: "086",
    sqpUrl: "https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/Science-SQP.pdf",
    msUrl: "https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/Science-MS.pdf",
  },
  {
    subject: "Social Science",
    code: "087",
    sqpUrl: "https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/SocialScience-SQP.pdf",
    msUrl: "https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/SocialScience-MS.pdf",
  },
  {
    subject: "Mathematics (Basic)",
    code: "241",
    sqpUrl: "https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/MathsBasic-SQP.pdf",
    msUrl: "https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/MathsBasic-MS.pdf",
  },
  {
    subject: "Mathematics (Standard)",
    code: "041",
    sqpUrl: "https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/MathsStandard-SQP.pdf",
    msUrl: "https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/MathsStandard-MS.pdf",
  },
];

// Helper for GitHub Pages basePath if configured
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${basePath}${path}`;
}

// ------------------------------------------------------------
// 3. NCERT CLASS 9 MATHEMATICS CHAPTERS (Verified PDF links)
// ------------------------------------------------------------
export const chapters: Chapter[] = [
  // Ganita Manjari Part I (Chapters 1–8)
  {
    id: "class9-ch01",
    class: "IX",
    subject: "Mathematics",
    book: "Ganita Manjari Part I",
    number: 1,
    title: "Orienting Yourself: The Use of Coordinates",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/iemh101.pdf",
  },
  {
    id: "class9-ch02",
    class: "IX",
    subject: "Mathematics",
    book: "Ganita Manjari Part I",
    number: 2,
    title: "Introduction to Linear Polynomials",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/iemh102.pdf",
  },
  {
    id: "class9-ch03",
    class: "IX",
    subject: "Mathematics",
    book: "Ganita Manjari Part I",
    number: 3,
    title: "The World of Numbers",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/iemh103.pdf",
  },
  {
    id: "class9-ch04",
    class: "IX",
    subject: "Mathematics",
    book: "Ganita Manjari Part I",
    number: 4,
    title: "Exploring Algebraic Identities",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/iemh104.pdf",
  },
  {
    id: "class9-ch05",
    class: "IX",
    subject: "Mathematics",
    book: "Ganita Manjari Part I",
    number: 5,
    title: "I'm Up and Down, and Round and Round",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/iemh105.pdf",
  },
  {
    id: "class9-ch06",
    class: "IX",
    subject: "Mathematics",
    book: "Ganita Manjari Part I",
    number: 6,
    title: "Measuring Space: Perimeter and Area",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/iemh106.pdf",
  },
  {
    id: "class9-ch07",
    class: "IX",
    subject: "Mathematics",
    book: "Ganita Manjari Part I",
    number: 7,
    title: "The Mathematics of Maybe: Introduction to Probability",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/iemh107.pdf",
  },
  {
    id: "class9-ch08",
    class: "IX",
    subject: "Mathematics",
    book: "Ganita Manjari Part I",
    number: 8,
    title: "Predicting What Comes Next: Exploring Sequences and Progressions",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/iemh108.pdf",
  },
  // Ganita Manjari Part II (Chapters 9–14)
  {
    id: "class9-ch09",
    class: "IX",
    subject: "Mathematics",
    book: "Ganita Manjari Part II",
    number: 9,
    title: "Propositions and their Converses",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/iemh201.pdf",
  },
  {
    id: "class9-ch10",
    class: "IX",
    subject: "Mathematics",
    book: "Ganita Manjari Part II",
    number: 10,
    title: "How Quantities Combine: Understanding Data",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/iemh202.pdf",
  },
  {
    id: "class9-ch11",
    class: "IX",
    subject: "Mathematics",
    book: "Ganita Manjari Part II",
    number: 11,
    title: "The World of Algorithms",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/iemh203.pdf",
  },
  {
    id: "class9-ch12",
    class: "IX",
    subject: "Mathematics",
    book: "Ganita Manjari Part II",
    number: 12,
    title: "Quadrilaterals",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/iemh204.pdf",
  },
  {
    id: "class9-ch13",
    class: "IX",
    subject: "Mathematics",
    book: "Ganita Manjari Part II",
    number: 13,
    title: "Two Variables, One Line",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/iemh205.pdf",
  },
  {
    id: "class9-ch14",
    class: "IX",
    subject: "Mathematics",
    book: "Ganita Manjari Part II",
    number: 14,
    title: "Math of Space: Surface Area and Volume",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/iemh206.pdf",
  },
  // Class 10 Mathematics (Chapters 1–14)
  {
    id: "class10-ch01",
    class: "X",
    subject: "Mathematics",
    book: "Mathematics",
    number: 1,
    title: "Real Numbers",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh101.pdf",
  },
  {
    id: "class10-ch02",
    class: "X",
    subject: "Mathematics",
    book: "Mathematics",
    number: 2,
    title: "Polynomials",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh102.pdf",
  },
  {
    id: "class10-ch03",
    class: "X",
    subject: "Mathematics",
    book: "Mathematics",
    number: 3,
    title: "Pair of Linear Equations in Two Variables",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh103.pdf",
  },
  {
    id: "class10-ch04",
    class: "X",
    subject: "Mathematics",
    book: "Mathematics",
    number: 4,
    title: "Quadratic Equations",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh104.pdf",
  },
  {
    id: "class10-ch05",
    class: "X",
    subject: "Mathematics",
    book: "Mathematics",
    number: 5,
    title: "Arithmetic Progressions",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh105.pdf",
  },
  {
    id: "class10-ch06",
    class: "X",
    subject: "Mathematics",
    book: "Mathematics",
    number: 6,
    title: "Triangles",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh106.pdf",
  },
  {
    id: "class10-ch07",
    class: "X",
    subject: "Mathematics",
    book: "Mathematics",
    number: 7,
    title: "Coordinate Geometry",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh107.pdf",
  },
  {
    id: "class10-ch08",
    class: "X",
    subject: "Mathematics",
    book: "Mathematics",
    number: 8,
    title: "Introduction to Trigonometry",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh108.pdf",
  },
  {
    id: "class10-ch09",
    class: "X",
    subject: "Mathematics",
    book: "Mathematics",
    number: 9,
    title: "Some Applications of Trigonometry",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh109.pdf",
  },
  {
    id: "class10-ch10",
    class: "X",
    subject: "Mathematics",
    book: "Mathematics",
    number: 10,
    title: "Circles",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh110.pdf",
  },
  {
    id: "class10-ch11",
    class: "X",
    subject: "Mathematics",
    book: "Mathematics",
    number: 11,
    title: "Areas Related to Circles",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh111.pdf",
  },
  {
    id: "class10-ch12",
    class: "X",
    subject: "Mathematics",
    book: "Mathematics",
    number: 12,
    title: "Surface Areas and Volumes",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh112.pdf",
  },
  {
    id: "class10-ch13",
    class: "X",
    subject: "Mathematics",
    book: "Mathematics",
    number: 13,
    title: "Statistics",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh113.pdf",
  },
  {
    id: "class10-ch14",
    class: "X",
    subject: "Mathematics",
    book: "Mathematics",
    number: 14,
    title: "Probability",
    pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh114.pdf",
  },
];

// ------------------------------------------------------------
// 4. NOTES
// Link can be a local file in public/notes/ (e.g. "/notes/ch1.pdf")
// or a Google Drive link.
//
// Example:
// {
//   class: "IX",
//   subject: "Mathematics",
//   chapter: 1,
//   title: "Ch 1: Coordinates — Quick Revision Notes",
//   type: "note",
//   link: "/notes/class9-ch1-coordinates.pdf",
// },
// ------------------------------------------------------------
export const notes: Note[] = [
  // Paste your notes here
];

// ------------------------------------------------------------
// 5. PREVIOUS & PRACTICE QUESTION PAPERS
// Link can be a local file in public/papers/ (e.g. "/papers/midterm.pdf")
// or a Google Drive link.
// Note: Class 9 has no board exam, so Class 9 papers are school or practice papers.
//
// Example:
// {
//   class: "IX",
//   subject: "Mathematics",
//   year: "2025",
//   title: "Class 9 Mid-Term Practice Paper (Set A)",
//   type: "practice paper",
//   link: "/papers/class9-midterm-2025.pdf",
// },
// ------------------------------------------------------------
export const papers: Paper[] = [
  // Paste your question papers here
];

// ------------------------------------------------------------
// 6. YOUTUBE VIDEOS
// Paste any YouTube URL (watch?v=..., youtu.be/..., or /shorts/...).
// The video ID is extracted automatically.
//
// Example:
// {
//   title: "Class 9 Ch 1 — Coordinates Explained",
//   class: "IX",
//   chapter: "Chapter 1",
//   url: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID",
// },
// ------------------------------------------------------------
export const videos: Video[] = [
  // [PASTE VIDEO LINKS]
];

// ------------------------------------------------------------
// 7. EXTRA DIRECT LINKS
// Official NCERT, CBSE Academic, and YouTube channel links are
// included automatically. Add extra links below.
//
// Example:
// {
//   title: "CBSE Class 9 Syllabus 2026-27",
//   description: "Official curriculum document from CBSE.",
//   url: "https://cbseacademic.nic.in/curriculum_2026.html",
//   category: "Official",
// },
// ------------------------------------------------------------
export const links: Link[] = [
  // Paste your extra links here
];
