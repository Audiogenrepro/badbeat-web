"use client";

import { useState, type FormEvent } from "react";

const BOOKING_EMAIL = "bookings@mntra.vegas";

export default function BookingsPage() {
  const [mailLink, setMailLink] = useState<string | null>(null);

  // There is no mail service behind this site, so the form opens a filled-in email
  // in the visitor's own mail app instead of claiming that a message was sent.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const body = [
      `Name: ${field("name")}`,
      `Email: ${field("email")}`,
      `Date: ${field("date") || "Not given"}`,
      `Venue / City: ${field("venue") || "Not given"}`,
      "",
      field("message"),
    ].join("\r\n");
    const link = `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(`Booking inquiry from ${field("name")}`)}&body=${encodeURIComponent(body)}`;
    setMailLink(link);
    window.location.href = link;
  }

  return (
    <div className="min-h-screen bg-black px-6 py-20 text-white">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-4 font-heading text-5xl font-black uppercase">Bookings</h1>
        <p className="mb-12 text-grey">For bookings and inquiries, please fill out the form below or email <a href="mailto:bookings@mntra.vegas" className="text-white underline">bookings@mntra.vegas</a>.</p>

        <div className="mb-12 border border-white/20 bg-neutral-900 p-8">
            <h2 className="mb-6 font-bold uppercase">Press Kit</h2>
            <p className="mb-6 text-sm text-grey">Download the official EPK including hi-res photos, bio, and technical rider.</p>
            <a href="/assets/badbeat-epk.pdf" download className="inline-block bg-white px-8 py-3 text-sm font-bold uppercase text-black transition hover:bg-grey">
                Download Press Kit (PDF)
            </a>
        </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="grid gap-6 md:grid-cols-2">
              <input name="name" type="text" placeholder="Promoter / Name" required className="bg-neutral-900 border border-white/20 p-4 text-white placeholder:text-neutral-600 focus:border-white focus:outline-none" />
              <input name="email" type="email" placeholder="Email Address" required className="bg-neutral-900 border border-white/20 p-4 text-white placeholder:text-neutral-600 focus:border-white focus:outline-none" />
            </div>
            <div className="grid gap-6 md:grid-cols-2">
                <input name="date" type="date" className="bg-neutral-900 border border-white/20 p-4 text-white placeholder:text-neutral-600 focus:border-white focus:outline-none" />
                <input name="venue" type="text" placeholder="Venue / City" className="bg-neutral-900 border border-white/20 p-4 text-white placeholder:text-neutral-600 focus:border-white focus:outline-none" />
            </div>
            <textarea name="message" rows={5} placeholder="Tell us about the event..." required className="bg-neutral-900 border border-white/20 p-4 text-white placeholder:text-neutral-600 focus:border-white focus:outline-none" />
            
            <button type="submit" className="bg-white py-4 text-sm font-bold uppercase text-black transition hover:bg-grey">
              Write the email
            </button>
            <p role="status" className="text-sm text-neutral-300">
              {mailLink ? (
                <>Your email app should open with your details. Press send there to reach us. If it did not open, <a href={mailLink} className="underline">try again</a> or write to {BOOKING_EMAIL}.</>
              ) : (
                <>This opens an email with your details, ready for you to send.</>
              )}
            </p>
          </form>
      </div>
    </div>
  );
}
