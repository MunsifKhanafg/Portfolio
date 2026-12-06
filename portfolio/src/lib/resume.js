import { profile } from '../data/portfolioData.js'

// The CV button shows whenever profile.resumeUrl is set. It points at
// /cv.html (public/cv.html), a printable CV page with a "Save as PDF" button.
// To use your own PDF instead, put it in /public and set resumeUrl to it.
export function useResumeAvailable() {
  return Boolean(profile.resumeUrl)
}
