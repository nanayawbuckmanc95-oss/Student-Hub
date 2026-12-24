# StudentHub

StudentHub helps you keep track of courses, grades, attendance, tasks and deadlines in one workspace.

## Get started

1. Open StudentHub in your browser and select **Continue with Google**.
2. Open **Settings** to enter your institution, level and current semester.
3. Choose your grading scale and check the classification cutoffs against your institution's rules.
4. Open **Courses** to add course codes, credit hours and grades.
5. Visit **Overview** to see your semester summary.

## Make the display comfortable

Choose Standard, Large or Extra large under **Text size** on the sign-in screen or in Settings. Your choice is saved in this browser on this device. Settings also lets you switch to dark mode.

## Install StudentHub

Select **Install app** in the banner when you visit StudentHub. You can also select **Install** in Settings. Follow your browser's instructions.

- On supported desktop and Android browsers, an installation prompt or address-bar icon may appear.
- On iPhone or iPad, open StudentHub in Safari, then select Share → Add to Home Screen.
- If installation is unavailable, check your browser's menu or try a supported browser. Installation requires HTTPS or localhost.

The banner can be dismissed for the current browser session. The app can save its basic interface for repeat visits, but Google sign-in and cloud sync require an internet connection. Offline access to account records is not guaranteed.

## Track your semester

- **Courses** holds your course details and grades. Log attendance for each course as sessions occur.
- **Tasks** helps you track work and mark it complete.
- **Deadlines** keeps assignment and exam dates together. Set reminder lead times when adding entries.
- **GPA planner** helps you explore grade targets.
- **Progress** lets you save semester results and review your history.
- **Student Wrapped** creates a recap from your recorded grades, credits and tasks.

GPA is the sum of each graded course's grade multiplied by its credits, divided by total graded credits. CGPA combines your starting GPA and saved semester results by credit weight. Save each semester once to avoid counting it twice.

## Reminders and backups

In Settings, select **Enable** for browser notifications if you want reminders. Your browser must grant permission. Reminders run while StudentHub is open; this version does not send push notifications when it is closed.

Use **Export** in Settings to download a JSON backup. You can also review your signed-in devices in Settings.

## If something isn't working

- **Google sign-in doesn't open:** Check your internet connection and contact your workspace administrator if the problem continues.
- **Changes aren't syncing:** Check your connection. If another device saved a newer version, review the refreshed data and retry your change.
- **Reminders don't appear:** Check browser notification permissions and keep StudentHub open.
- **Grades look wrong:** Check your course credits, current semester and grading cutoffs in Settings.

## Setup for workspace administrators

StudentHub is a static HTML, CSS and JavaScript app. Serve this folder over HTTPS for installation and Google sign-in. For local testing, run a static server such as `python -m http.server 8000` in this folder and open `http://localhost:8000`.

The existing `config.js` supplies the Supabase project URL and publishable client key. Google sign-in requires the Google provider to be enabled in Supabase, the Google OAuth callback configured in Google Cloud, and the deployed app URL allowed in Supabase Auth redirect settings. See the [Supabase Google sign-in guide](https://supabase.com/docs/guides/auth/social-login/auth-google).

The existing cloud features expect the project's StudentHub database setup. Use your project's existing schema and configuration when deploying. The app files here do not include the database schema.
