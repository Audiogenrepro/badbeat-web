import type { Metadata } from "next";
import Image from "next/image";
import SetVideo from "@/components/SetVideo";

export const metadata: Metadata = { title: "Media | BADBEAT" };

// Wide photos take the full row. The others sit two across.
const photos = [
  { src: "/edc-finger-up.jpg", alt: "BADBEAT pointing up behind the decks at EDC Las Vegas 2026", wide: true },
  { src: "/edc-booth.jpg", alt: "BADBEAT on the Neon Garden stage above a crowd in red light", wide: false },
  { src: "/edc-crew.jpg", alt: "Friend in a Techno Taco Tuesday shirt pointing at BADBEAT on stage", wide: false },
  { src: "/edc-headphones.jpg", alt: "BADBEAT listening on headphones while mixing", wide: true },
  { src: "/edc-daylight.jpg", alt: "BADBEAT with an arm raised under the stage's hanging pyramid", wide: false },
  { src: "/edc-portrait.jpg", alt: "BADBEAT smiling behind the decks", wide: false },
  { src: "/image1.jpg", alt: "Crowd in front of a stage with colored smoke and mirror balls", wide: true },
];

export default function MediaPage() {
  return (
    <div className="pt-36 pb-24">
      <div className="wrap">
        <h1 className="title mb-12">Media</h1>
        <SetVideo />
      </div>
      <div className="mt-4 grid gap-4 px-5 md:mx-auto md:max-w-[1280px] md:grid-cols-2 md:px-10">
        {photos.map((p) => (
          <div key={p.src} className={`relative ${p.wide ? "aspect-[3/2] md:col-span-2" : "aspect-[4/5]"}`}>
            <Image src={p.src} alt={p.alt} fill sizes={p.wide ? "(min-width: 1280px) 1200px, 100vw" : "(min-width: 768px) 50vw, 100vw"} className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
