import type { Metadata } from "next";
import { Andika, Patrick_Hand } from "next/font/google";
import "./globals.css";

const patrickHand = Patrick_Hand({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const andika = Andika({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Study Setu — Class 9 & 10 NCERT Chapters, Notes & Papers",
  description:
    "A warm, playful, and uncluttered study website for CBSE Class 9 and Class 10 students: NCERT chapters, notes, previous question papers, and YouTube lessons.",
  openGraph: {
    title: "Study Setu — Class 9 & 10 Study Hub",
    description:
      "Notes, NCERT chapters, question papers and YouTube lessons for CBSE Class 9 and Class 10 students.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Study Setu — Class 9 & 10 Study Hub",
    description:
      "Notes, NCERT chapters, question papers and YouTube lessons for CBSE Class 9 and Class 10 students.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${patrickHand.variable} ${andika.variable}`}>
      <body className="bg-cream text-ink antialiased">{children}</body>
    </html>
  );
}
