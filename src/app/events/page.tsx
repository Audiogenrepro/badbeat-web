import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getUpcomingEvents } from "@/lib/events";

export const metadata: Metadata = { title: "Events | BADBEAT" };
export const revalidate = 3600;

export default function EventsPage() {
  const sortedEvents = getUpcomingEvents();

  // Generate JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    "name": "Badbeat",
    "url": "https://www.djbadbeat.com",
    "event": sortedEvents.map(e => ({
        "@type": "MusicEvent",
        "name": e.name,
        "startDate": e.date,
        "location": {
            "@type": "Place",
            "name": e.venue,
            "address": {
                "@type": "PostalAddress",
                "addressLocality": e.city
            }
        },
        "image": `https://www.djbadbeat.com${e.flyerImage}`
    }))
  };

  return (
    <div className="wrap min-h-[80vh] pt-36 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 className="title mb-12">Events</h1>
      {sortedEvents.length === 0 ? (
        <div className="relative flex min-h-[460px] flex-col justify-end overflow-hidden p-6 md:min-h-[560px] md:p-12">
          <Image src="/edc-headphones.jpg" alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover object-[60%_30%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-black/10" />
          <div className="relative">
            <p className="max-w-xl text-3xl leading-tight font-black md:text-4xl">No public shows are announced right now.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/bookings" className="btn btn-solid">Book BADBEAT</Link>
              <a href="https://instagram.com/badbeat" target="_blank" rel="noopener" className="btn btn-line">Follow on Instagram</a>
            </div>
          </div>
        </div>
      ) : (
        <ul className="border-t-2 border-white">
          {sortedEvents.map((event) => (
            <li key={event.id} className="grid gap-6 border-b border-white/30 py-8 md:grid-cols-[200px_1fr_auto] md:items-center">
              <div className="relative aspect-[3/2] bg-panel">
                <Image src={event.flyerImage || "/logo.png"} alt="" fill sizes="(min-width: 768px) 200px, 100vw" className="object-cover" />
              </div>
              <div>
                <p className="text-soft">
                  {new Date(event.date).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
                </p>
                <h2 className="mt-1 text-3xl font-black tracking-tight">{event.name}</h2>
                <p className="mt-1 text-lg">{event.venue}, {event.city}</p>
              </div>
              {event.ticketUrl.startsWith("http") && (
                <a href={event.ticketUrl} target="_blank" rel="noopener" className="btn btn-solid">Tickets</a>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
