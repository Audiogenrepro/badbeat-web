import type { Metadata } from "next";
import MixList from "@/components/MixList";

export const metadata: Metadata = { title: "Listen | BADBEAT" };

export default function ListenPage() {
  return (
    <div className="wrap min-h-[80vh] pt-36 pb-24">
      <h1 className="title mb-12 md:mb-16">Listen</h1>
      <MixList />
      <a href="https://soundcloud.com/badbeat" target="_blank" rel="noopener" className="btn btn-line mt-14">
        More on SoundCloud
      </a>
    </div>
  );
}
