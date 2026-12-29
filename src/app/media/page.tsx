import type { Metadata } from "next";
import Image from "next/image";
import SetVideo from "@/components/SetVideo";

export const metadata: Metadata = { title: "Media | BADBEAT" };

const photos = [
  { src: "/edc-2026.jpg", alt: "BADBEAT on stage at EDC Las Vegas 2026", wide: true },
  { src: "/image2.jpg", alt: "DJ booth seen from the middle of the crowd", wide: false },
  { src: "/image3.jpg", alt: "People dancing with hands raised", wide: false },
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
          <div key={p.src} className={`relative aspect-[3/2] ${p.wide ? "md:col-span-2" : ""}`}>
            <Image src={p.src} alt={p.alt} fill sizes={p.wide ? "(min-width: 1280px) 1200px, 100vw" : "(min-width: 768px) 50vw, 100vw"} className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
