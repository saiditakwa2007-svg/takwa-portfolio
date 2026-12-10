"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import { profile } from "@/data/profile";

// Optional: set NEXT_PUBLIC_FORM_ENDPOINT (e.g. a Formspree URL) to send without a mail app.
const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
const field = "w-full border-b border-ivory/40 bg-transparent py-3 focus:border-gold";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (!endpoint) {
      const body = `${data.get("message")}\n\n${data.get("name")} (${data.get("email")})`;
      location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio enquiry")}&body=${encodeURIComponent(body)}`;
      setStatus("Your email app should open with the message ready to send.");
      return;
    }
    setStatus("Sending…");
    try {
      const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("Message sent. Thank you!");
    } catch {
      setStatus(`Message not sent. Please email ${profile.email}.`);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <label className="block">Name<input name="name" required autoComplete="name" className={field} /></label>
      <label className="block">Email<input name="email" type="email" required autoComplete="email" className={field} /></label>
      <label className="block">Message<textarea name="message" required rows={4} className={field} /></label>
      <button className="btn btn-gold"><Send size={18} /> Send message</button>
      <p role="status">{status}</p>
    </form>
  );
}
