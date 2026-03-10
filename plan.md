# Poetry Share – Project Plan

## Overview

A poetry sharing website built with Next.js, Tailwind CSS, and InstantDB. Users sign in with magic codes and can post poems. The home page shows all poems from all users, newest first.

---

## 1. Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js (App Router) | Framework |
| Tailwind CSS | Styling |
| InstantDB | Database + Authentication |
| Vercel | Deployment |

---

## 2. Features

- [ ] **Magic code authentication** – Users enter email, receive code, sign in
- [ ] **Sign up / Log in** – Same flow; InstantDB creates account if new
- [ ] **Post poem** – Logged-in users can submit title + body
- [ ] **Public feed** – All poems visible on home page, ordered newest first
- [ ] **Sign out** – Logged-in users can sign out

---

## 3. Data Model (InstantDB)

### Entities

| Entity | Fields |
|--------|--------|
| `$users` | `email` (built-in) |
| `poems` | `title`, `body`, `createdAt` |

### Links

| Link | Relationship |
|------|--------------|
| `poemAuthors` | `poems` → one `author` → `$users` |

---

## 4. File Structure

| File | Purpose |
|------|---------|
| `instant.schema.ts` | InstantDB schema definition |
| `instant.perms.ts` | Permission rules |
| `src/lib/db.ts` | InstantDB client init |
| `src/app/page.tsx` | Main page (auth + feed + post form) |
| `src/app/layout.tsx` | Root layout |
| `.env.local` | `NEXT_PUBLIC_INSTANT_APP_ID` |

---

## 5. UI Flow

### Signed Out
1. Show login form
2. User enters email → "Send Code"
3. User enters code from email → "Verify Code"
4. On success → show main app

### Signed In
1. Header: user email + Sign out
2. Poem form: title input, body textarea, "Post Poem" button
3. Feed: list of all poems (newest first)
4. Each poem: title, body, author email, delete (if owner)

---

## 6. Permissions (instant.perms.ts)

| Entity | View | Create | Update | Delete |
|--------|------|--------|--------|--------|
| `poems` | Everyone | Logged in | Author only | Author only |

---

## 7. Vercel Deployment

- [ ] Push code to GitHub
- [ ] Import project in Vercel
- [ ] Add env var: `NEXT_PUBLIC_INSTANT_APP_ID`
- [ ] Deploy

---

## 8. InstantDB Setup (CLI)

- [ ] `npx instant-cli login`
- [ ] `npx instant-cli push` (schema)
- [ ] `npx instant-cli push perms` (permissions)

---

## 9. Progress Checklist

| Task | Status |
|------|--------|
| Create Next.js project | ✅ Done |
| Install @instantdb/react | ✅ Done |
| Create instant.schema.ts | ✅ Done |
| Create instant.perms.ts | ✅ Done |
| Create src/lib/db.ts | ✅ Done |
| Create .env.local with App ID | ✅ Done |
| Implement magic code login | ✅ Done |
| Implement poem form | ✅ Done |
| Implement poems feed | ✅ Done |
| Build succeeds | ✅ Done |
| Push schema to InstantDB | ⬜ Run `npx instant-cli login` then `npx instant-cli push` |
| Push permissions to InstantDB | ⬜ Run `npx instant-cli push perms` |
| Test locally | ✅ Dev server ready |
| Deploy to Vercel | ⬜ Pending |

---

## App ID

`bbe8add0-fe49-4fcc-9bfc-e101277272d5`
