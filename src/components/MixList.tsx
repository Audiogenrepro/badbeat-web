import mixesData from "@/data/mixes.json";
import { Mix } from "@/types";

export default function MixList() {
  return (
    <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
      {(mixesData as Mix[]).map((mix) => (
        <article key={mix.id}>
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h3 className="text-2xl leading-tight font-black tracking-tight">{mix.title}</h3>
            <p className="shrink-0 text-soft">
              {new Date(mix.date).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })}
            </p>
          </div>
          <iframe
            className="h-[166px] w-full bg-panel"
            title={`${mix.title} on SoundCloud`}
            loading="lazy"
            allow="autoplay"
            src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(mix.url)}&color=%23ff3a1d&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false`}
          />
        </article>
      ))}
    </div>
  );
}
