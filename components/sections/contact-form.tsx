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
    <form onSubmit={onSubmit} className="grid gap-5">
      <Field label="Name" name="name" autoComplete="name" />
      <Field label="Email" name="email" type="email" autoComplete="email" />
      <Field label="Subject" name="topic" />
      <label className="grid gap-2 text-[15px]">
        <span className="text-[#151515]/55">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          className="border-b border-[#151515]/25 bg-transparent py-2 outline-none placeholder:text-[#151515]/35 focus:border-[#151515]"
          placeholder="What do you want to talk about?"
        />
      </label>
      <button type="submit" className="mt-2 w-fit border-b border-[#151515] pb-1 text-[18px] font-medium">
        Send ↑
      </button>
      {sent ? (
        <p className="text-[14px] text-[#151515]/60" role="status">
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
    <label className="grid gap-2 text-[15px]">
      <span className="text-[#151515]/55">{label}</span>
      <input
        name={name}
        type={type}
        required
        autoComplete={autoComplete}
        className="border-b border-[#151515]/25 bg-transparent py-2 outline-none focus:border-[#151515]"
      />
    </label>
  );
}
