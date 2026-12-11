"use client";

import { FormEvent, useState } from "react";
import { profile } from "@/content/site";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const topic = String(data.get("topic") ?? "");
    const message = String(data.get("message") ?? "");
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const href = `mailto:${profile.email}?subject=${encodeURIComponent(topic || "Portfolio note")}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <Field label="Name" name="name" autoComplete="name" />
      <Field label="Email" name="email" type="email" autoComplete="email" />
      <Field label="Subject" name="topic" />
      <label className="grid gap-2 text-sm">
        <span className="text-mute">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          className="rounded-2xl border border-line bg-transparent px-4 py-3 text-paper outline-none placeholder:text-mute/60 focus:border-white/40"
          placeholder="What do you want to talk about?"
        />
      </label>
      <button
        type="submit"
        className="mt-2 inline-flex w-fit rounded-full border border-line bg-paper px-5 py-2.5 text-sm text-ink"
      >
        {profile.cta}
      </button>
      {sent ? (
        <p className="text-sm text-mute" role="status">
          Your mail app should open with this note addressed to {profile.email}.
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <label className="grid gap-2 text-sm">
      <span className="text-mute">{label}</span>
      <input
        name={name}
        type={type}
        required
        autoComplete={autoComplete}
        className="rounded-2xl border border-line bg-transparent px-4 py-3 text-paper outline-none focus:border-white/40"
      />
    </label>
  );
}
