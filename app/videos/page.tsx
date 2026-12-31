import type { Metadata } from "next";
import { VideoCard } from "@/components/VideoCard";
import { OTHER_VIDEOS } from "@/lib/sorrows";

const description =
  "Short teachings on Our Lady of Sorrows and the Seven Sorrows devotion, including the two-part explanation from Gabi After Hours and a word from Fr. Ripperger.";

export const metadata: Metadata = {
  title: "Videos",
  description,
  alternates: { canonical: "/videos" },
  openGraph: { title: "Learn more about Our Lady of Sorrows", description, url: "/videos", type: "website" },
};

const LONG = OTHER_VIDEOS.filter((v) => v.orientation !== "portrait");
const SHORTS = OTHER_VIDEOS.filter((v) => v.orientation === "portrait");

export default function VideosPage() {
  return (
    <article>
      <header className="mb-10">
        <div className="eyebrow mb-2">Videos</div>
        <h1 className="text-[clamp(2rem,3vw+1rem,3rem)] font-extrabold leading-[1.1] text-accent tracking-tight mb-4">
          Learn more about Our Lady of Sorrows
        </h1>
        <p className="prose text-text">
          For those who want to go deeper: who Our Lady of Sorrows is, why
          her sorrows matter, and why this devotion is so loved. Tap a card
          to watch. Each one opens in a small player on this page.
        </p>
      </header>

      <section aria-labelledby="teachings">
        <h2 id="teachings" className="eyebrow mb-4">Teachings · watch in order</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {LONG.map((v) => (
            <div key={v.videoId} className="flex flex-col gap-3">
              <VideoCard videoId={v.videoId} title={v.title} author={v.author} />
              <p className="text-[13.5px] text-text-muted leading-relaxed px-1">{v.blurb}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="shorts" className="mt-14 pt-10 border-t border-border">
        <h2 id="shorts" className="eyebrow mb-4">In a minute</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {SHORTS.map((v) => (
            <div key={v.videoId} className="flex flex-col gap-3">
              <VideoCard videoId={v.videoId} title={v.title} author={v.author} orientation="portrait" />
              <p className="text-[13.5px] text-text-muted leading-relaxed px-1">{v.blurb}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
