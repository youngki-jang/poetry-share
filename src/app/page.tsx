"use client";

import React, { useState, useRef } from "react";
import { id, type InstaQLEntity } from "@instantdb/react";
import db from "@/lib/db";
import schema from "../../instant.schema";

type Poem = InstaQLEntity<typeof schema, "poems", { author: {} }>;

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans">
      <header className="border-b border-stone-200 bg-white px-4 py-4">
        <h1 className="text-2xl font-serif font-semibold tracking-tight text-stone-800">
          Poetry Share
        </h1>
      </header>
      <main className="mx-auto max-w-2xl px-4 py-8">
        <db.SignedIn>
          <PoemFeed />
        </db.SignedIn>
        <db.SignedOut>
          <Login />
        </db.SignedOut>
      </main>
    </div>
  );
}

function Login() {
  const [sentEmail, setSentEmail] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-stone-800">
            Sign in to share your poetry
          </h2>
          <p className="mt-2 text-sm text-stone-500">
            Enter your email and we&apos;ll send you a magic code to log in.
          </p>
        </div>
        {!sentEmail ? (
          <EmailStep
            onSendEmail={setSentEmail}
            isSending={isSending}
            setIsSending={setIsSending}
          />
        ) : (
          <CodeStep
            sentEmail={sentEmail}
            onBack={() => setSentEmail("")}
            isVerifying={isVerifying}
            setIsVerifying={setIsVerifying}
          />
        )}
      </div>
    </div>
  );
}

function EmailStep({
  onSendEmail,
  isSending,
  setIsSending,
}: {
  onSendEmail: (email: string) => void;
  isSending: boolean;
  setIsSending: (v: boolean) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = inputRef.current?.value?.trim();
    if (!email) return;
    onSendEmail(email);
    setIsSending(true);
    db.auth
      .sendMagicCode({ email })
      .catch((err) => {
        alert("Error: " + (err.body?.message ?? err.message));
        onSendEmail("");
      })
      .finally(() => setIsSending(false));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        ref={inputRef}
        type="email"
        className="w-full rounded-lg border border-stone-300 px-4 py-3 text-stone-800 placeholder:text-stone-400 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
        placeholder="Enter your email"
        required
        autoFocus
        disabled={isSending}
      />
      <button
        type="submit"
        className="w-full rounded-lg bg-amber-600 px-4 py-3 font-medium text-white transition-colors hover:bg-amber-700 disabled:opacity-60"
        disabled={isSending}
      >
        {isSending ? "Sending..." : "Send Code"}
      </button>
    </form>
  );
}

function CodeStep({
  sentEmail,
  onBack,
  isVerifying,
  setIsVerifying,
}: {
  sentEmail: string;
  onBack: () => void;
  isVerifying: boolean;
  setIsVerifying: (v: boolean) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = inputRef.current?.value?.trim();
    if (!code) return;
    setIsVerifying(true);
    db.auth
      .signInWithMagicCode({ email: sentEmail, code })
      .catch((err) => {
        alert("Error: " + (err.body?.message ?? err.message));
        inputRef.current?.focus();
      })
      .finally(() => setIsVerifying(false));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <p className="text-sm text-stone-600">
        We sent a code to <strong>{sentEmail}</strong>. Check your inbox and
        paste it below.
      </p>
      <input
        ref={inputRef}
        type="text"
        className="w-full rounded-lg border border-stone-300 px-4 py-3 text-stone-800 placeholder:text-stone-400 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
        placeholder="123456..."
        required
        autoFocus
        disabled={isVerifying}
      />
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onBack}
          className="rounded-lg border border-stone-300 px-4 py-3 font-medium text-stone-600 transition-colors hover:bg-stone-100"
        >
          Back
        </button>
        <button
          type="submit"
          className="flex-1 rounded-lg bg-amber-600 px-4 py-3 font-medium text-white transition-colors hover:bg-amber-700 disabled:opacity-60"
          disabled={isVerifying}
        >
          {isVerifying ? "Verifying..." : "Verify Code"}
        </button>
      </div>
    </form>
  );
}

function PoemFeed() {
  const user = db.useUser();
  const { isLoading, error, data } = db.useQuery({
    poems: {
      $: { order: { createdAt: "desc" } },
      author: {},
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-amber-500 border-t-transparent" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg bg-red-50 p-4 text-red-700">
        Error: {error.message}
      </div>
    );
  }

  const poems = data?.poems ?? [];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <p className="text-sm text-stone-600">
          Signed in as <span className="font-medium text-stone-800">{user.email}</span>
        </p>
        <button
          onClick={() => db.auth.signOut()}
          className="text-sm font-medium text-amber-600 hover:text-amber-700"
        >
          Sign out
        </button>
      </div>

      <PoemForm authorId={user.id} />

      <section>
        <h2 className="mb-4 text-lg font-semibold text-stone-800">
          All Poems
        </h2>
        {poems.length === 0 ? (
          <p className="rounded-lg border border-dashed border-stone-300 bg-stone-50 py-12 text-center text-stone-500">
            No poems yet. Be the first to share!
          </p>
        ) : (
          <ul className="space-y-6">
            {poems.map((poem) => (
              <PoemCard key={poem.id} poem={poem} currentUserId={user.id} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function PoemForm({ authorId }: { authorId: string }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const t = title.trim();
    const b = body.trim();
    if (!t || !b) return;

    db.transact(
      db.tx.poems[id()]
        .update({
          title: t,
          body: b,
          createdAt: Date.now(),
        })
        .link({ author: authorId })
    );

    setTitle("");
    setBody("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm"
    >
      <h3 className="mb-4 text-lg font-semibold text-stone-800">
        Share a poem
      </h3>
      <div className="space-y-4">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 placeholder:text-stone-400 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
          required
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Your poem..."
          rows={6}
          className="w-full resize-none rounded-lg border border-stone-300 px-4 py-2 text-stone-800 placeholder:text-stone-400 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
          required
        />
        <button
          type="submit"
          className="rounded-lg bg-amber-600 px-4 py-2 font-medium text-white transition-colors hover:bg-amber-700"
        >
          Post Poem
        </button>
      </div>
    </form>
  );
}

function PoemCard({
  poem,
  currentUserId,
}: {
  poem: Poem;
  currentUserId: string;
}) {
  const authorEmail = poem.author?.email ?? "Anonymous";
  const isOwner = poem.author?.id === currentUserId;

  return (
    <li className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-stone-800">{poem.title}</h3>
      <p className="mt-2 whitespace-pre-wrap font-serif text-stone-600">
        {poem.body}
      </p>
      <div className="mt-4 flex items-center justify-between text-sm text-stone-500">
        <span>{authorEmail}</span>
        {isOwner && (
          <button
            onClick={() => db.transact(db.tx.poems[poem.id].delete())}
            className="text-red-500 hover:text-red-600"
          >
            Delete
          </button>
        )}
      </div>
    </li>
  );
}
