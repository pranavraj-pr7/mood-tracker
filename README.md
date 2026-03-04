# Mood Tracker

A simple mood tracker built for **Udbhav 2026** hackathon at C.R. Rao AIMSCS.

**Stack:** Next.js 15, Tailwind, shadcn/ui, Firebase Auth + Firestore, Groq API (AI insights)

---

## Setup (5 minutes)

### 1. Install & run
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 2. Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com) → your project
2. **Authentication** → Sign-in method → Enable **Google** (and optionally Email/Password)
3. **Firestore Database** → Create database (start in test mode, then deploy rules)
4. Deploy Firestore rules: `firebase deploy --only firestore` (or copy `firestore.rules` in Console)

### 3. Groq API key

1. Go to [console.groq.com](https://console.groq.com) → API Keys
2. Create a key (free tier)
3. Add to `.env.local`:
```
GROQ_API_KEY=gsk_xxxxxxxxxxxx
```

### 4. Restart dev server
```bash
npm run dev
```

---

## Project structure (simplified)

| File | What it does |
|------|--------------|
| `src/app/page.tsx` | Home: Google login, redirects to /dashboard |
| `src/app/dashboard/page.tsx` | Protected dashboard (mood tracker) |
| `src/app/layout.tsx` | Wraps app with Providers (auth) |
| `src/app/api/insights/route.ts` | API: calls Groq for mood insights |
| `src/lib/firebase.ts` | Firebase init (Auth, Firestore) |
| `src/context/AuthContext.tsx` | Tracks logged-in user |
| `src/components/auth/LoginForm.tsx` | Login form |
| `src/components/auth/SignupForm.tsx` | Sign up form |
| `src/components/dashboard/MoodDashboard.tsx` | Main screen: log mood, history |
| `src/components/mood/MoodPicker.tsx` | 5 mood buttons (Great → Bad) |
| `src/components/mood/MoodHistory.tsx` | List of past entries |
| `src/components/mood/InsightCard.tsx` | AI insight (emoji, summary, tip) |

---

## Flow

1. **Sign up** or **Sign in** (Firebase Auth)
2. **Pick a mood** (Great / Good / Okay / Low / Bad)
3. **Add optional note** (e.g. "Had a tough meeting")
4. **Log mood** → Saves to Firestore + fetches AI insight from Groq
5. **See insight** (sentiment summary + emoji + wellness tip)
6. **History** shows past entries

---

## AI usage disclosure (for pitch)

This app uses **Groq API** (Llama 3.3) to generate mood insights. AI usage will be disclosed in our hackathon presentation.
