# CST Countdown

A mobile-first exam countdown for the **1st-semester mid-term exams (December 2026)** of the Computer Science & Technology (CST) department, Dhaka Government Polytechnic Institute, Bangladesh.

> ডিসেম্বর ২০২৬-এর ১ম সেমিস্টার মিডটার্ম পরীক্ষার জন্য একটি সহজ কাউন্টডাউন ওয়েব অ্যাপ। ফোনে অ্যাপ হিসেবে ইনস্টল করা যায়।

This is a student-made project. It is **not** an official website of the institute.

## Features

- Live countdown to the next exam (days, hours, minutes, seconds), calculated in Bangladesh time (UTC+06:00)
- Full exam schedule with a status for each exam: upcoming, live now, or done
- Today / tomorrow highlight and a study-gap view between exams
- One-tap "Add to Google Calendar" for every exam
- Light and dark theme
- Installable as an app on phones (PWA), works offline after the first visit
- Share button in the header
- No tracking, no ads, no backend

## Install on your phone

1. Open the live site in Chrome on Android.
2. Tap **ইনস্টল করুন** in the banner at the top.
3. The app is added to your home screen.

On iPhone, open the site in Safari, tap Share, then **Add to Home Screen**. If you opened the link inside Facebook or Messenger, open it in your browser first.

The install button appears only on phones. It is hidden on desktop.

## Project structure

```
index.html            the whole app (HTML, CSS, JS)
manifest.webmanifest  app name, colors, icons
sw.js                 service worker (offline support)
vercel.json           headers and caching for Vercel
icons/                app icons
fonts/                self-hosted fonts (Hind Siliguri, Anek Bangla, Space Grotesk)
```

There is no build step. It is plain static files.

## Run locally

Service workers need HTTP, not `file://`, so use a small local server:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New, then Project**, and import the repository.
3. Set **Framework Preset** to `Other`. Leave the build command and output directory empty.
4. Click **Deploy**.

Every push to the main branch redeploys the site automatically.

## Change the exam schedule

Open `index.html` and find the `CFG` object near the top of the script. The `exams` list holds each exam's name, code and date. Exam time is set by `start` and `end` (currently 09:00 to 10:00), and the timezone by `offset` (`+06:00`).

After editing dates, bump the cache version in `sw.js` so users get the new schedule on their next visit.

## Notes

- Always confirm dates against the official routine from the institute. If the routine changes, update the schedule.
- The institute's name and seal are used only to identify the department this countdown is made for.

## Credits

Made by [Asraful](https://github.com/asraful-2010).
