import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DownloadPdfButton } from "@/components/DownloadPdfButton";
import { SORROWS } from "@/lib/sorrows";

const description =
  "The seven sorrows of Mary, from the prophecy of Simeon to the burial of Jesus, each with scripture, a reflection, and its prayer from the Kibeho chaplet.";

export const metadata: Metadata = {
  title: "The Seven Sorrows",
  description,
  alternates: { canonical: "/sorrows" },
  openGraph: { title: "The Seven Sorrows of Mary", description, url: "/sorrows", type: "website" },
};

export default function SorrowsPage() {
  return (
    <article>
      <header className="mb-10">
        <div className="eyebrow mb-2">The Seven Sorrows</div>
        <h1 className="text-[clamp(2rem,3vw+1rem,3rem)] font-extrabold leading-[1.1] text-accent tracking-tight mb-4">
          Seven swords through her heart
        </h1>
        <p className="prose text-text">
          “And you yourself a sword will pierce” (Luke 2:35). The Church
          remembers seven moments when Mary’s heart was pierced by the
          suffering of her Son. Meditate on one at a time, with its scripture,
          its reflection, and its prayer, then pray one Our Father and seven
          Hail Marys.
        </p>
        <div className="mt-5">
          <DownloadPdfButton />
        </div>
      </header>

      <ol className="grid grid-cols-1 md:grid-cols-2 gap-5 list-none p-0">
        {SORROWS.map((s) => (
          <li key={s.slug}>
            <Link
              href={`/sorrows/${s.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface hover:border-accent hover:shadow-md transition-all"
            >
              <div className="relative aspect-[16/10] bg-accent-soft overflow-hidden">
                <Image
                  src={s.image}
                  alt={s.imageAlt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-full bg-surface/95 text-accent text-[15px] font-extrabold shadow-sm">
                  {s.number}
                </span>
              </div>
              <div className="flex flex-col gap-1.5 p-5">
                <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-sorrow">
                  {s.ordinal} sorrow · {s.scriptureRef}
                </div>
                <h2 className="text-[20px] font-extrabold text-text tracking-tight leading-snug">
                  {s.title}
                </h2>
                <p className="text-[14px] text-text-muted leading-relaxed line-clamp-3">
                  {s.reflection}
                </p>
                <span className="mt-2 text-[13px] font-bold text-accent group-hover:underline underline-offset-2">
                  Meditate →
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </article>
  );
}
