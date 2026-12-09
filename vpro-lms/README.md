# VPro Skills – Student LMS

A front-end-only Learning Management System for VPro Skills EduTech students
(React + Vite + Tailwind CSS). No backend: all data lives in `src/data/` and
student interactions persist in `localStorage`.

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # serve the build
node scripts/generate-pdfs.mjs   # regenerate the sample PDFs (optional)
```
Demo sign-in is pre-filled (mahesh@gmail.com / demo1234). Use the profile menu → *Reset demo data* to restore the sample state.

## Notes
- Course totals are derived from the session data: 65 sessions, 42 completed, 23 pending (65%).
- Only two YouTube URLs were supplied; they are used (alternating, via youtube-nocookie.com) for all sessions.
- Sessions of Module 6 are locked (upcoming). 
- Sample PDFs in `public/assets/pdfs/` are real, generated files.
