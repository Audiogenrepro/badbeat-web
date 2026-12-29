import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "About | BADBEAT" };

const facts = [
  ["From", "Mexico"],
  ["Based in", "Las Vegas"],
  ["Founder of", "Techno Taco Tuesday"],
  ["Works with", "MNTRA and Tronic"],
];

export default function AboutPage() {
  return (
    <div className="pt-18">
      <div className="grid lg:grid-cols-[5fr_6fr]">
        <div className="relative min-h-[110vw] lg:min-h-[860px]">
          <Image src="/heros.jpg" alt="Portrait of BADBEAT in sunglasses and a black shirt" fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover object-[50%_30%]" priority />
        </div>
        <div className="px-5 py-16 md:px-14 lg:py-20">
          <h1 className="title">Music first. Always.</h1>
          <div className="mt-10 max-w-2xl space-y-6 text-lg leading-relaxed">
            <p>
              For more than two decades, BADBEAT has built a reputation for thoughtful musical storytelling and respect for the
              dance floor. From Mexico and based in Las Vegas, he creates every set in the moment, guided by instinct,
              curiosity and the people in front of him.
            </p>
            <p>
              A lifetime of collecting records connects timeless classics, forgotten gems and forward-thinking productions.
              That music has taken him to clubs, festivals and underground spaces across North America, Europe and Mexico.
              In 2026 he played the Neon Garden stage at EDC Las Vegas.
            </p>
            <p>
              BADBEAT has shared lineups with Adam Beyer, Richie Hawtin, Green Velvet, Joseph Capriati and Carl Cox. In 2014 he
              founded Techno Taco Tuesday, a Las Vegas community built around discovery, connection and a shared love of
              underground electronic music. It has run for more than ten years.
            </p>
            <p className="text-2xl leading-snug font-bold">
              The best sets aren’t remembered for a single track. They’re remembered for how they made people feel.
            </p>
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t-2 border-white pt-8">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="text-soft">{k}</dt>
                <dd className="text-xl font-bold">{v}</dd>
              </div>
            ))}
          </dl>
          <Link href="/bookings" className="btn btn-solid mt-12">Book BADBEAT</Link>
        </div>
      </div>
    </div>
  );
}
