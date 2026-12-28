# Study Setu

A warm, playful, uncluttered study website for CBSE **Class 9** and **Class 10** students — built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS** as a fully static site.

No login, no sign-up, no forms, no ads, and no trackers.

## Screenshots

### Desktop (1280px)
![Study Setu Desktop](public/images/desktop.png)

### Mobile (360px)
![Study Setu Mobile](public/images/mobile.png)

---

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To build the static site into `out/`:

```bash
npm run build
```

---

## How to Add Content

You only need to edit **one file**: [`content/data.ts`](content/data.ts).  
Each section in `content/data.ts` has a commented example right above it.

1. **Set your YouTube channel link**  
   Replace `"[YOUR CHANNEL LINK]"` with your channel URL:
   ```ts
   export const channelUrl: string = "https://www.youtube.com/@YourChannel";
   ```

2. **Add Notes**  
   Put PDF files inside `public/notes/` (or use a Google Drive link), then add an entry to `notes` in `content/data.ts`:
   ```ts
   {
     class: "IX",
     subject: "Mathematics",
     chapter: 1,
     title: "Ch 1: Coordinates — Quick Revision Notes",
     type: "note",
     link: "/notes/class9-ch1-coordinates.pdf",
   },
   ```

3. **Add Question Papers**  
   Put PDF files inside `public/papers/` (or use a Google Drive link), then add an entry to `papers` in `content/data.ts`:
   ```ts
   {
     class: "IX",
     subject: "Mathematics",
     year: "2025",
     title: "Class 9 Mid-Term Practice Paper (Set A)",
     type: "practice paper",
     link: "/papers/class9-midterm-2025.pdf",
   },
   ```

4. **Add YouTube Videos**  
   Paste any YouTube URL (`youtube.com/watch?v=...`, `youtu.be/...`, or `youtube.com/shorts/...`) into `videos` in `content/data.ts`:
   ```ts
   {
     title: "Class 9 Ch 1 — Coordinates Explained",
     class: "IX",
     chapter: "Chapter 1",
     url: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID",
   },
   ```

5. **Add Extra Direct Links**  
   Add extra study links inside `links` in `content/data.ts`.

---

## How to Publish for Free

### Option 1: Vercel or Netlify (Easiest)
1. Push this folder to a free GitHub repository (or drag the `out/` folder to [Netlify Drop](https://app.netlify.com/drop)).
2. Connect the repository on **Vercel** or **Netlify**.
3. Set build command to `npm run build` and publish directory to `out`.

### Option 2: GitHub Pages
1. `public/.nojekyll` is already included so GitHub Pages serves `_next/` assets properly.
2. If your site is hosted at `https://username.github.io/repo-name/`, open `next.config.ts`, uncomment `basePath`, and build with:
   ```bash
   NEXT_PUBLIC_BASE_PATH="/repo-name" npm run build
   ```
3. Deploy the generated `out/` folder to GitHub Pages.

---

*NCERT books are the property of NCERT and open on [ncert.nic.in](https://ncert.nic.in/textbook.php?iemh1=2-8).*
