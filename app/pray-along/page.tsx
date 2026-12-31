import type { Metadata } from "next";
import Link from "next/link";
import { VideoCard } from "@/components/VideoCard";
import { PRAY_ALONG_VIDEOS } from "@/lib/sorrows";

const description =
  "Pray the Rosary of the Seven Sorrows along with a guide: full guided chaplets from Carmen Soriano, Doug Barry, and Catholic Minute (Ken Yasinski).";

export const metadata: Metadata = {
  title: "Pray Along",
  description,
  alternates: { canonical: "/pray-along" },
  openGraph: { title: "Pray the Seven Sorrows Rosary along with a guide", description, url: "/pray-along", type: "website" },
};

export default function PrayAlongPage() {
  return (
    <article>
      <header className="mb-10">
        <div className="eyebrow mb-2">Pray Along</div>
        <h1 className="text-[clamp(2rem,3vw+1rem,3rem)] font-extrabold leading-[1.1] text-accent tracking-tight mb-4">
          Pray the Seven Sorrows along with a guide
        </h1>
        <p className="prose text-text">
          Sometimes the best help to begin is to pray <em>alongside</em>{" "}
          someone else. Each of these is the complete chaplet, with a
          different voice and pace. Tap a card to open the video in a quiet
          player on this page.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {PRAY_ALONG_VIDEOS.map((v) => (
          <div key={v.videoId} className="flex flex-col gap-3">
            <VideoCard videoId={v.videoId} title={v.title} author={v.author} />
            <p className="text-[13.5px] text-text-muted leading-relaxed px-1">{v.blurb}</p>
          </div>
        ))}
      </div>

      <section className="mt-16 pt-10 border-t border-border">
        <h2 className="eyebrow mb-3">A note before you begin</h2>
        <p className="prose text-text-muted">
          Guides word the prayers a little differently, and that is fine. If you
          would like to follow the words used at Kibeho, keep the{" "}
          <Link href="/pray">full text</Link> open beside the video. If your
          attention strays, come back gently. Our Lady is patient; the point
          is not perfection but presence.
        </p>
      </section>
    </article>
  );
}
