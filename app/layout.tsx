import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import MagneticEffect from "@/components/MagneticEffect";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["700", "800"],
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "StudySetu",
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
    <html lang="en" className={`${plusJakartaSans.variable} ${inter.variable}`}>
      <body className="bg-cream text-ink antialiased">
        <MagneticEffect />
        {children}
      </body>
    </html>
  );
}
