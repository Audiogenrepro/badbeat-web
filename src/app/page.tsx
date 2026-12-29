import Image from "next/image";
import Link from "next/link";
import MixList from "@/components/MixList";
import SetVideo from "@/components/SetVideo";
import { getUpcomingEvents } from "@/lib/events";

export const revalidate = 3600;

export default function Home() {
  const upcomingEvents = getUpcomingEvents().slice(0, 3);

  return (
    <>
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
        <div className="absolute inset-x-0 top-18 bottom-[24%]">
          <Image
            src="/edc-stage.jpg"
            alt="BADBEAT on stage with one arm raised in front of the crowd at EDC Las Vegas 2026"
            fill
            sizes="100vw"
            className="object-cover object-[50%_70%]"
            priority
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
        </div>
        <div className="wrap relative pb-10 md:pb-14">
          <h1>
            <Image
              src="/logo.png"
              alt="BADBEAT"
              width={1500}
              height={291}
              sizes="(min-width: 768px) 760px, 90vw"
              className="h-auto w-full max-w-[760px]"
              priority
            />
          </h1>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-6">
            <p className="max-w-md text-lg leading-snug md:text-xl">
              Las Vegas DJ for more than 20 years and founder of Techno Taco Tuesday.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#edc" className="btn btn-solid">Watch the EDC set</a>
              <Link href="/bookings" className="btn btn-line">Book</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="edc" className="scroll-mt-18 py-16 md:py-24">
        <div className="wrap">
          <h2 className="title mb-8 md:mb-12">Live at EDC Las Vegas 2026</h2>
          <SetVideo />
          <p className="mt-5 text-lg text-soft">The full set from the Neon Garden stage.</p>
        </div>
      </section>

      <section className="bg-panel py-16 md:py-24">
        <div className="wrap">
          <h2 className="title mb-10 md:mb-14">Listen</h2>
          <MixList />
          <a href="https://soundcloud.com/badbeat" target="_blank" rel="noopener" className="btn btn-line mt-12">
            More on SoundCloud
          </a>
        </div>
      </section>

      {upcomingEvents.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="wrap">
            <h2 className="title mb-10">Next shows</h2>
            <ul className="border-t-2 border-white">
              {upcomingEvents.map((event) => (
                <li key={event.id} className="grid gap-1 border-b border-white/30 py-6 md:grid-cols-3 md:items-baseline">
                  <span className="text-soft">
                    {new Date(event.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                  </span>
                  <span className="text-2xl font-black">{event.name}</span>
                  <span className="md:text-right">{event.venue}, {event.city}</span>
                </li>
              ))}
            </ul>
            <Link href="/events" className="btn btn-line mt-10">All events</Link>
          </div>
        </section>
      )}

      <section className="grid md:grid-cols-2">
        <div className="relative min-h-[110vw] bg-panel md:min-h-[720px]">
          <Image src="/edc-portrait.jpg" alt="BADBEAT smiling behind the decks at EDC Las Vegas 2026" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[50%_40%]" />
        </div>
        <div className="flex flex-col justify-center bg-white px-5 py-16 text-black md:px-16">
          <h2 className="title">Music first. Always.</h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed md:text-xl">
            BADBEAT connects timeless classics, forgotten gems and forward-thinking productions. Every set is created in the
            moment, guided by instinct, curiosity and the people on the floor.
          </p>
          <div className="mt-10">
            <Link href="/about" className="btn bg-black text-white hover:bg-red hover:text-black">Read the story</Link>
          </div>
        </div>
      </section>
    </>
  );
}
