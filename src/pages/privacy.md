---
layout: ../layouts/Legal.astro
title: Privacy Policy
---

# Privacy Policy for Owloud

**Last updated: December 21, 2026**

This Privacy Policy explains how **Carlos Islas** ("we", "us",
or "our") collects, uses, and protects your information when you use the
**Owloud** mobile application for iPhone and Android (the "App"). Owloud is an English-learning app where
you follow a learning path of stories and grammar lessons, listen to audiobooks
and short stories with synchronized text, tap words to see their translation,
read sentences aloud, save words to a personal vocabulary, and practice with
flashcards and quizzes.

By using the App, you agree to this Privacy Policy. If you do not agree, please
do not use the App.

---

## 1. Information We Collect

### a) Information you give us

- **Account information (optional).** You can use the App without an account.
  If you create one with email, we collect your **email address** and
  **password**, and we email you a verification code to confirm the address.
  Authentication is handled by our backend provider, Supabase. Your password is
  stored by Supabase in a securely hashed form — we never see or store your
  password in plain text.
- **Sign in with Apple.** If you sign in with Apple (available on iPhone),
  Apple shares your **email address** (or an Apple-provided private relay
  email if you choose to hide your real one) and an identifier for your Apple
  ID. We do not keep your name from Apple.
- **Sign in with Google.** If you sign in with Google, Google shares your
  **name**, your **email address**, and a link to your Google **profile
  photo**. Supabase keeps them with your account; the App does not use the
  photo.
- **Onboarding answers.** During onboarding you may give us your **name**, your
  **English level**, **why you want to learn English**, **how you heard about
  Owloud**, your **daily listening goal**, the **story you pick** to start
  with, which of its words you already know, your answers to its first
  exercises, and whether you want a daily reminder. The App takes your
  **native language** (which sets the App's language and the language of
  translations) from your phone's settings, and asks you for it only when it
  can't tell. These answers are stored on your device, except why you want to
  learn English and how you heard about Owloud, which are sent only to our
  usage analytics. Your native language, your English level, the story you
  pick, your answers to the exercises, and whether you turned on reminders are
  also sent to our usage analytics (see below).

### b) Information created as you use the App

- **Learning activity.** Words you save to your vocabulary, the notes you add
  to them, the collections you create, your flashcard practice and review
  schedule, your progress on the learning path, your answers to practice
  exercises and quizzes, chapters and stories you complete, books you mark as
  favorites, your best quiz score for each story, and your listening and
  reading time.
- **Streak and progress history.** The days you were active (up to about the
  last two years), which the streak screen's calendar uses; a short per-day
  history (roughly the last 60 days) of how long you listened and how many
  flashcards you reviewed, which the progress charts use; and the time of day
  you started practicing on your last seven practice days, which sets the time
  of your daily reminder (see Section 6).
- **Playback.** Your playback position in each chapter.
- **Plan usage.** Whether you have Owloud Pro; how much of the free plan's
  daily allowances you have used (learning-path chapters, sentence
  translations, and natural-voice sentences); how many chapters you have
  finished; whether the App's discounted offer has been unlocked for you and
  what unlocked it; when the App last showed you its gift or the offer; when
  you last left the App; and any chapters you unlocked with Feathers in earlier
  versions of the App.
- **Preferences.** Your English level, the avatar you choose, daily goal,
  reminder settings, App language, the reader's light or dark theme, whether
  stories ask you listening questions, and flashcard settings (mode, audio
  speed, autoplay, and how many new words each session brings).
- **Ratings.** After the first chapter of a book, at the end of a story on the
  learning path, and on a card at the end of the Library, the App may ask you
  to rate the book, the story, or the App with a face and an optional comment.
  If you pick a face or write a comment, your rating is sent to us like a
  report (see below), with the book or story it is about and, for a story,
  how well you did in its practice.
- **Reports and feedback you send us.** If you report a problem, send
  feedback, or flag a wrong translation, a flashcard, or an exercise, we
  receive the report type and category, your message, your **name** (as set in
  your profile), your account ID if you are signed in, the App version, and the
  language of your translations. If you choose to include an **email address**
  so we can reply, we receive it too. A report also includes what it is about:
  for a translation or a flashcard, the word, the translation and examples that
  were shown, and the book they came from; for an exercise, the exercise, its
  options, the right answer, and the answer you gave; for reading aloud, the
  sentence and the text the speech recognition wrote (never audio). Reports
  are stored on our backend.

### c) Information collected automatically

- **Word lookups.** When you tap a word, its translation, pronunciation, part
  of speech, and example sentences are served from our own backend, which was
  built in bulk from public dictionary data — no word is sent live to a
  third-party dictionary service.
  Recorded pronunciations of words and the audio of example sentences are
  served from our content delivery network (see Section 2). When a word has no
  recording there, the App plays one from **Wikimedia Commons**, the public
  media library where those recordings are kept. Like any web server,
  Wikimedia receives your IP address and standard request information (such as
  your operating system) when the recording loads, never your name or account
  details.
  Most sentence translations come ready-made from our content delivery
  network. When you ask for a translation into your language that isn't ready
  — of a word, of a sentence from the book or story you are reading, or of a
  quiz question — that text is sent to our translation service, which uses
  **DeepL** and stores the result so the same text does not need to be
  translated twice. When you type a word to add it to your vocabulary, what you
  type is sent the same way, from the second letter, to show its translation.
  Only the text itself is sent — never your name or account details.
- **Pronunciation.** When no recording is available for a word, the App uses
  your device's built-in text-to-speech to pronounce it. This happens on your
  device and sends nothing to us.
- **Reading aloud (microphone and speech recognition).** Some lessons ask you
  to read a sentence aloud. Only then, and only if you allow it, the App uses
  your **microphone** and your phone's **speech recognition** (Apple's on
  iPhone, Google's on Android) to turn what you say into text and show which
  words came through clearly. To recognize the sentence better, the App gives
  the speech recognition the words it expects to hear. Depending on your
  phone, that happens on the device itself or on Apple's or Google's servers.
  The App does not save the recording, and we never receive it. When a word is
  not recognized, the App sends our usage analytics the words that were missed
  and the first few words the speech recognition wrote in their place (no
  audio), so we can make the grading fairer.
- **Usage analytics (PostHog).** We collect usage events — such as opening the
  App, the onboarding steps you view, your answer to Apple's tracking prompt,
  starting or completing a chapter or a lesson, practicing flashcards, looking
  up or saving a word, viewing the paywall or an offer, opening the App from a
  notification, adding or removing Owloud's widget, and completing a purchase
  or the error shown if one fails — to understand how the App is used and to
  improve it. PostHog also records basic device and App information (such as
  device model, operating system, App version, and language) and an
  approximate location (such as your city), estimated from your connection —
  never your device's GPS location. PostHog does not keep your IP address.
  Events are linked to a random identifier, and to your account ID
  when you are signed in. They also carry a few facts that help us read them:
  your English level, the language of your translations, why you want to learn
  English, how you heard about Owloud, your subscription status, and whether
  you use the widget. Some events include the word you tap to look up, the
  answer you pick in some exercises, and the words missed when you read aloud
  (see above); events never include your name, your email address, your list of
  saved words, your notes, or your messages. The App also asks PostHog which
  features to turn on for you, for example while we test a new one.
- **Crash and performance data (Sentry).** If the App crashes or hits a
  technical error, a report is sent to Sentry so we can find and fix the
  problem: the crash trace, device model, operating system version, App
  version, a random identifier for the installation, and the last steps before
  the error (the screens you opened, changes in your connection, and the
  addresses of recent network requests, which can include a word you looked
  up). Sentry also receives performance measurements, such as how long screens
  and network requests take to load. Sentry does not receive your name, email
  address, or account ID.
- **Purchase information.** Subscriptions are sold and charged by **Apple**
  (App Store, on iPhone) or **Google** (Google Play, on Android) and managed
  through **RevenueCat**, which receives your purchase receipt and
  subscription status, your IP address, and identifiers for your device (on
  iPhone, the identifier Apple assigns to the App on your device; on Android,
  your advertising ID and Android ID), along with the random ID that Meta's SDK
  creates for this installation. RevenueCat knows you by your account ID when
  you are signed in, and by a random ID when you are not. We never see your
  payment card details. RevenueCat also sends these subscription events (a
  free trial starting, a payment, a renewal, or a cancellation, with the plan
  and its price) to our usage analytics (PostHog). To link them to your usage
  events, the App gives RevenueCat the random identifier our analytics uses
  (your account ID when you are signed in).
- **Ad measurement (Meta).** We advertise Owloud on Facebook and Instagram;
  the App itself shows no ads. To learn which of our ads work, **Meta** is
  told about a few moments: when the App is installed and opened (reported by
  Meta's SDK inside the App), when you create an account or finish onboarding
  (reported by the App), and when you start a free trial, subscribe, or renew
  (reported by **RevenueCat** from its servers, with the plan and its price).
  With these events Meta receives device and App information (such as device
  model, operating system, App version, and language), your IP address, a
  random ID that Meta's SDK creates for this installation, information about
  how the App was installed, and an ID for your purchases (your account ID if
  you are signed in). It also receives your device's **advertising
  identifier**: on iPhone, only if you allow tracking when Apple asks; on
  Android, unless you delete it in your device settings (see Section 8). On
  iPhone, RevenueCat also sends the identifier Apple assigns to the App on your
  device. These events never include your name, your email address, or the
  words you save.
- **App updates (Expo).** The App checks Expo's servers for updates when it
  starts. Like any web server, Expo receives your IP address, along with your
  App version, your device platform, and a random installation identifier.
- **Technical operation.** Standard information needed to operate the App and our
  backend (for example, network requests to load books, chapters, and audio).
  To know whether you are online, the App checks now and then with a Google
  server, which receives your IP address like any web server.

We do **not** collect your precise (GPS) location, your contacts, or the photos
on your device. Apart from the ad measurement with Meta described above, which
on iPhone uses your advertising identifier only with your permission, we do not
track you across other companies' apps or websites.

---

## 2. Where Your Data Is Stored

- **On your device.** Your onboarding answers and all of your learning data —
  saved words, notes, collections, flashcard and learning-path progress, quiz
  scores, stats, streaks, playback position, and preferences — are stored
  **locally on your device**. If you add Owloud's widget, the App shares your
  streak with it, on your device. If you delete the App, this local data is
  removed with it.
- **A copy with your account.** If you are signed in, the App keeps a **copy of
  that data with your account** on our backend (Supabase) and keeps it up to
  date as you use the App: your name, avatar, languages, level and goals, saved
  words with their notes, translations and review schedule, collections,
  progress on the learning path and in books and stories, quiz scores,
  favorites, streak and history, reminder and flashcard settings, and how much
  of the free plan you have used. It is there so your progress can come back
  when you sign in on another device or after reinstalling the App. If you
  create an account after using the App without one, the progress you already
  made is copied too. The copy does not include your Pro status, your email
  address, or your password. If you never sign in, nothing is uploaded.
  Signing out or uninstalling the App does not remove the copy; deleting your
  account does (see Section 7).
- **On our backend (Supabase).** Your **account** (email address, hashed
  password, login session, and what Apple or Google share when you sign in
  with them), the **copy of your progress** if you are signed in, and the
  **reports and ratings you submit** are stored there. Book, chapter, story,
  lesson, and quiz information also comes from this backend.
- **On our content delivery network (Cloudflare).** The audio of books and
  stories, synchronized transcripts, ready-made sentence translations,
  recorded pronunciations, the audio of example sentences, and cover and story
  images are delivered through **Cloudflare**. Like any web server, Cloudflare
  receives your device's IP address and standard request information when it
  serves these files.
- **With our analytics, crash-reporting, and advertising providers.** Usage
  events are processed by PostHog, crash reports by Sentry, and ad-measurement
  events by Meta. When you start a free trial, subscribe, renew, cancel, or
  have a billing problem, RevenueCat's server also sends us a notice through
  **Telegram**, and once a day an automated job sends us a usage summary there
  (see Section 4).

---

## 3. How We Use Your Information

We use your information to:

- Create and secure your account and keep you signed in, if you have one.
- Keep a copy of your progress with your account, if you are signed in, so it
  can come back when you sign in on another device or after reinstalling.
- Provide the core features: audio playback, synchronized text, word
  translations, saved vocabulary, flashcards, the learning path and its
  practice (including reading aloud), quizzes, and progress tracking.
- Remember your preferences, start you at the right place on the learning
  path, and suggest books that match your English level.
- Apply the free plan (for example, the free chapters, the daily
  learning-path chapters and sentence translations, and the saved-word limit),
  decide when to show you our discounted offer, and unlock Owloud Pro features
  when you subscribe.
- Send you optional **reminder notifications** if you enable them, around the
  time you usually practice (see Section 6).
- Answer and act on the reports, ratings, and feedback you send us.
- Understand how the App is used (analytics), fix crashes, and improve the App.
- Measure and improve our ads on Facebook and Instagram (for example, how many
  people install the App, sign up, or subscribe after seeing one), so they
  reach more people who may find Owloud useful.

We do **not** sell your personal information, and the App does not show ads.
We share the limited data described in Section 1 with Meta only to measure and
improve our own ads.

---

## 4. Third-Party Services

The App relies on the following third parties. Each has its own privacy policy
that governs how it handles data:

| Service                                        | Purpose                                                          | What it may receive                                                                                                                                                                                                                                                                                                       |
| ---------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Supabase**                                   | Authentication, content backend, your progress copy, and reports | Your email, hashed password, login session, the name, email and profile-photo link Google shares, the copy of your progress if you are signed in, and the reports and ratings you submit                                                                                                                                 |
| **Cloudflare**                                 | Delivering audio, transcripts, translations, and images (CDN)    | Your IP address and standard request data when content loads                                                                                                                                                                                                                                                              |
| **Resend**                                     | Sending account emails (verification codes)                      | Your email address                                                                                                                                                                                                                                                                                                        |
| **Expo (EAS Update)**                          | Delivering App updates                                           | Your IP address, App version, device platform, random installation ID                                                                                                                                                                                                                                                     |
| **Apple (Sign in with Apple)**                 | Optional login on iPhone                                         | Shares with us your email (or a private relay email) and an Apple ID identifier                                                                                                                                                                                                                                          |
| **Google (Google Sign-In)**                    | Optional login                                                   | Shares with us your name, email, and a link to your profile photo                                                                                                                                                                                                                                                        |
| **Apple App Store / Google Play / RevenueCat** | Subscription billing and management                              | Purchase receipt and subscription status (no card details), your account ID or a random ID, our analytics' random ID, your IP address, device identifiers (see Section 1)                                                                                                                                                  |
| **Meta** (Facebook SDK)                        | Measuring our ads on Facebook and Instagram                      | Installs, App opens, sign-ups, onboarding completion, trials and purchases; device and App information, IP address, advertising identifier (see Section 1)                                                                                                                                                                |
| **PostHog**                                    | Usage analytics                                                  | Usage events, subscription events from RevenueCat, device and App information, approximate location (such as your city); PostHog does not keep your IP address                                                                                                                                                           |
| **Sentry**                                     | Crash, error, and performance reporting                          | Crash traces, the last screens and network requests before an error, performance data, device model, OS and App version, a random installation ID                                                                                                                                                                         |
| **DeepL** (via our translation service)        | Word, sentence, and question translations                        | The text you ask to translate, and what you type to add a word                                                                                                                                                                                                                                                           |
| **Wikimedia Commons**                          | Recorded pronunciations of words                                 | Your IP address and standard request data when a recording loads                                                                                                                                                                                                                                                          |
| **Apple / Google** (speech recognition)        | Turning what you read aloud into text                            | The sound of your voice while you read a sentence aloud, when your phone does not process it on the device, and the words of that sentence                                                                                                                                                                                |
| **Google** (connection check)                  | Knowing whether you are online                                   | Your IP address and standard request data                                                                                                                                                                                                                                                                                 |
| **Telegram**                                   | Notifying us of subscriptions and sending us a daily summary     | Subscription notices: the kind of event (trial, purchase, renewal, cancellation, billing problem, plan change, or expiration), the plan, its price and dates, your country, and the ID linked to your purchases. The daily summary: for each new user, approximate city and country, device model, language, App version, and what they did in the App, with no name, email, or ID |
| **GitHub** (GitHub Actions)                    | Running the automated job that writes our daily summary          | The usage and purchase data the job reads from PostHog and RevenueCat while it runs                                                                                                                                                                                                                                      |

We encourage you to review the privacy policies of these providers. We are not
responsible for the privacy practices of third-party services.

---

## 5. Legal Bases for Processing (for users in the EEA/UK)

Where the GDPR applies, we process your data on these legal bases:

- **Performance of a contract** — to provide the App and its features,
  including your subscription and, if you have an account, the copy of your
  progress.
- **Consent** — for optional reminder notifications, for using your
  microphone and speech recognition when you read aloud, and, on iPhone, for
  sharing your advertising identifier with Meta (Apple's tracking prompt). You
  can withdraw your consent at any time (see Section 8).
- **Legitimate interests** — to keep the App secure, to measure how the App is
  used (analytics), to fix crashes and errors, to improve it, and to measure
  how well our ads work.

---

## 6. Notifications

If you enable reminders, the App schedules **local notifications** on your
device: **at most one a day**. It arrives around the time you usually practice
(based on when you started practicing on your last seven practice days, between
8 AM and 9 PM), or at a fixed time if you choose one in Settings. When your
streak is about to reset, that day's reminder says so. Some days it mentions
the book or story you left halfway, your next lesson on the learning path, one
of the week's free short stories, or the words waiting for review; if you
haven't opened the App for a few days, it says so, and after ten days the
reminders stop until you open the App again. They are scheduled on your device
from your own progress, not sent from our servers. You can turn them off at any
time in the App or in your device's system settings, and deleting your account
in the App turns them off too. Granting notification permission is always
optional.

---

## 7. Data Retention

- **Local data** remains on your device until you delete it in the App or
  uninstall the App.
- **The copy of your progress** is kept, and kept up to date, for as long as
  your account exists. Signing out or uninstalling the App does not remove it;
  deleting your account does, right away.
- **Account data** is retained for as long as your account exists. When you
  delete your account in the App (**Profile → Settings → Delete account**) or
  ask us to by email (see [Delete your account](/delete-account)), we delete
  your account information and the copy of your progress from our backend,
  except where we must keep certain records to comply with the law. Deleting
  it in the App also clears your learning data from that device (a few
  settings, such as the App's language, the reader's theme, and your flashcard
  settings, stay on it) and cancels your reminders. If you signed in with
  Apple, Apple asks you to confirm once more so we can revoke the App's access
  to your Apple ID; if you cancel that step, your account is still deleted,
  and you can remove Owloud from your Apple ID's settings yourself.
- **Reports and ratings** you submit are kept for as long as needed to review
  and fix the reported problem. When you delete your account, we keep them but
  remove your name and account ID from them. If a report includes an email
  address you typed and you want it removed, write to us.
- **Purchase records** are kept by Apple, Google, and RevenueCat as tax and
  accounting laws require. The subscription notices and daily summaries we
  receive through Telegram stay in our private chat until we delete them.
- **Analytics, crash, and ad-measurement data** are retained by PostHog,
  Sentry, and Meta according to their own retention policies.

---

## 8. Your Rights and Choices

Depending on where you live, you may have the right to:

- Access the personal data we hold about you.
- Correct inaccurate data.
- Delete your data ("right to be forgotten").
- Object to or restrict certain processing.
- Withdraw consent for notifications, the microphone, or tracking.
- Request a copy of your data (data portability).

You can also control your device's advertising identifier yourself:

- **iPhone:** the App asks before using it, and you can change your answer at
  any time in **Settings → Privacy & Security → Tracking**.
- **Android:** you can delete or reset it in your device's settings (for
  example, **Settings → Privacy → Ads** or **Settings → Google → Ads**,
  depending on your device).

To exercise any of these rights, contact us at **support@owloud.app**.
You can also remove most of your data yourself by deleting your account in the
App, or, if you never created one, by uninstalling it.

---

## 9. Children's Privacy

The App is not directed to children under **13**,
and we do not knowingly collect personal data from them. If you believe a child
has provided us personal data, please contact us and we will delete it.

---

## 10. Data Security

We use reasonable technical and organizational measures to protect your data,
including encrypted connections (HTTPS), a managed authentication provider,
and access rules that let each account read and change only its own copy of
its progress. However, no method of transmission or storage is 100% secure,
and we cannot guarantee absolute security.

---

## 11. International Data Transfers

Your data may be processed on servers located outside your country,
including by our providers listed in Section 4. Where required, we rely on
appropriate safeguards for such transfers.

---

## 12. Changes to This Policy

We may update this Privacy Policy from time to time. When we do, we will change
the "Last updated" date at the top. Significant changes will be communicated
within the App where appropriate. Continued use of the App after changes means
you accept the updated policy.

---

## 13. Contact Us

If you have questions about this Privacy Policy or your data, contact us at:

- **Carlos Islas**
- **Email:** support@owloud.app
