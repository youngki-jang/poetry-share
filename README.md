# Poetry Share

A simple poetry sharing website built with Next.js, Tailwind CSS, and InstantDB.

## Features

- **Magic code authentication** – Sign up and log in with email
- **Post poems** – Logged-in users can share poems (title + body)
- **Public feed** – All poems displayed on the home page, newest first

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure InstantDB**
   - Your App ID is already set in `.env.local`
   - Push the schema and permissions to your Instant app:
     ```bash
     npx instant-cli login   # if not already logged in
     npx instant-cli push    # push schema
     npx instant-cli push perms   # push permissions
     ```

3. **Run the dev server**
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add the environment variable:
   - `NEXT_PUBLIC_INSTANT_APP_ID` = `bbe8add0-fe49-4fcc-9bfc-e101277272d5`
4. Deploy
