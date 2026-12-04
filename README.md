# Telecast - Faculty Paging System (Firebase)

Students page an available teacher from a kiosk; the faculty TV shows and speaks the announcement.
Built with static pages + Firebase Hosting, Firestore, and Authentication. See **SETUP.txt** for the full steps.

Pages: `/` students, `/teacher`, `/admin`, `/tv`.
Before deploying, put your own Firebase settings in `public/firebase-config.js`.

Teachers can turn on sound, vibration and notification alerts on `/teacher` (works while the page is open).

Phone notifications for teachers (even when away): see **Part 5** in SETUP.txt (needs the Firebase Blaze plan).
