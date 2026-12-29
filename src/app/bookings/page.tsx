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
    <div className="wrap grid gap-14 pt-36 pb-24 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
      <div>
        <h1 className="title">Bookings</h1>
        <p className="mt-8 max-w-md text-lg leading-relaxed">
          Send the details of your event, or write to{" "}
          <a href={`mailto:${BOOKING_EMAIL}`} className="font-bold underline underline-offset-4 hover:text-red">{BOOKING_EMAIL}</a>.
        </p>
        <h2 className="mt-12 text-2xl font-black">Press kit</h2>
        <p className="mt-2 max-w-md text-soft">Bio and photos for promoters.</p>
        <a href="/assets/badbeat-epk.pdf" download className="btn btn-line mt-5">Download the PDF</a>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-2">
        <label className="grid gap-2 font-bold">
          Your name
          <input name="name" type="text" autoComplete="name" required className="field font-normal" />
        </label>
        <label className="grid gap-2 font-bold">
          Your email
          <input name="email" type="email" autoComplete="email" required className="field font-normal" />
        </label>
        <label className="grid gap-2 font-bold">
          Event date
          <input name="date" type="date" className="field font-normal [color-scheme:dark]" />
        </label>
        <label className="grid gap-2 font-bold">
          Venue and city
          <input name="venue" type="text" className="field font-normal" />
        </label>
        <label className="grid gap-2 font-bold md:col-span-2">
          About the event
          <textarea name="message" rows={6} required className="field font-normal" />
        </label>
        <button type="submit" className="btn bg-red text-black hover:bg-white md:col-span-2">Write the email</button>
        <p role="status" className="text-soft md:col-span-2">
          {mailLink ? (
            <>
              Your email app should open with your details. Press send there to reach us. If it did not open,{" "}
              <a href={mailLink} className="text-white underline">try again</a> or write to {BOOKING_EMAIL}.
            </>
          ) : (
            <>This opens an email with your details, ready for you to send.</>
          )}
        </p>
      </form>
    </div>
  );
}
