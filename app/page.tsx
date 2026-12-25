import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DownloadPdfButton } from "@/components/DownloadPdfButton";
import { SEVEN_GRACES, SORROWS } from "@/lib/sorrows";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const WAYS = [
  {
    href: "/pray",
    title: "How to pray",
    body: "Every prayer of the chaplet in order, with a tap-along bead counter. Quiet, text only.",
    cta: "Begin →",
    icon: (
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    ),
  },
  {
    href: "/sorrows",
    title: "The seven sorrows",
    body: "Meditate on each sorrow with its scripture, reflection, prayer, and sacred art.",
    cta: "Meditate →",
    icon: (
      <>
        <path d="M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 11c0 5.65-7 10-7 10z" />
        <path d="M12 3v6" />
      </>
    ),
  },
  {
    href: "/pray-along",
    title: "Pray along (video)",
    body: "Guided Seven Sorrows rosaries — pick a voice and a pace that helps you pray.",
    cta: "Watch →",
    icon: <polygon points="6 4 20 12 6 20 6 4" />,
  },
  {
    href: "/kibeho",
    title: "Our Lady of Kibeho",
    body: "The story of the only Church-approved apparitions in Africa, and why she asked for this rosary.",
    cta: "Read →",
    icon: (
      <>
        <circle cx="12" cy="7" r="4" />
        <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
      </>
    ),
  },
];

export default function HomePage() {
  return (
    <article>
      {/* Hero */}
      <section className="flex flex-col sm:flex-row gap-7 sm:gap-9 items-start">
        <div className="shrink-0 w-full sm:w-60 mx-auto sm:mx-0">
          <div className="relative aspect-[350/479] rounded-xl overflow-hidden ring-1 ring-border shadow-sm bg-accent-soft">
            <Image
              src="/ourLadyOfKibeho.jpg"
              alt="The statue of Our Lady of Kibeho in Rwanda — Mary in a white gown and blue veil, hands joined in prayer, a rosary in her hands"
              fill
              priority
              sizes="(min-width: 640px) 240px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="eyebrow mb-3">
            <span className="ornament">✦ ✦ ✦</span>
          </div>
          <h1 className="text-[clamp(2rem,3vw+1rem,3.25rem)] font-extrabold leading-[1.05] text-accent tracking-tight mb-4">
            The Rosary of the Seven Sorrows
          </h1>
          <p className="prose text-text">
            At Kibeho, Rwanda, Our Lady — <em>Nyina wa Jambo</em>, Mother of
            the Word — asked that this ancient rosary be prayed again
            throughout the world. Seven sorrows, seven Hail Marys each:
            walking with Mary from Simeon’s prophecy to her Son’s tomb, and
            asking for the grace of true repentance.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              href="/pray"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-[14px] font-bold text-white hover:bg-accent-strong transition-colors"
            >
              Pray the rosary now
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
            <DownloadPdfButton label="Download PDF" />
          </div>
          <p className="mt-3 text-[13px] text-text-muted">
            About 20 minutes. The PDF works offline on your phone or desktop.
          </p>
        </div>
      </section>

      {/* Ways to pray */}
      <section aria-labelledby="ways-heading" className="mt-14 pt-10 border-t border-border">
        <h2 id="ways-heading" className="eyebrow mb-5">
          Where to begin
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WAYS.map((w) => (
            <Link
              key={w.href}
              href={w.href}
              className="group rounded-xl border border-border bg-surface p-5 hover:border-accent hover:shadow-sm transition-all"
            >
              <div className="text-accent mb-2">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {w.icon}
                </svg>
              </div>
              <h3 className="text-[17px] font-extrabold text-text">{w.title}</h3>
              <p className="mt-1 text-[14px] text-text-muted leading-relaxed">{w.body}</p>
              <span className="mt-3 inline-block text-[13px] font-bold text-accent group-hover:underline underline-offset-2">
                {w.cta}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* The seven sorrows */}
      <section aria-labelledby="sorrows-overview" className="mt-14 pt-10 border-t border-border">
        <div className="flex items-end justify-between gap-4 mb-5">
          <h2 id="sorrows-overview" className="eyebrow">
            The Seven Sorrows
          </h2>
          <Link href="/sorrows" className="text-[13px] font-bold text-accent hover:underline underline-offset-2">
            All with scripture →
          </Link>
        </div>
        <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 list-none p-0">
          {SORROWS.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/sorrows/${s.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface hover:border-accent transition-colors"
              >
                <div className="relative aspect-[4/3] bg-accent-soft overflow-hidden">
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 240px, (min-width: 640px) 33vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-3.5">
                  <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-sorrow">
                    {s.ordinal} sorrow
                  </div>
                  <div className="mt-0.5 text-[15px] font-extrabold leading-snug text-text">
                    {s.shortTitle}
                  </div>
                  <div className="mt-0.5 text-[12px] text-text-muted">{s.scriptureRef}</div>
                </div>
              </Link>
            </li>
          ))}
          <li className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link
              href="/pray"
              className="flex h-full min-h-32 flex-col justify-center rounded-lg bg-accent p-5 text-white hover:bg-accent-strong transition-colors"
            >
              <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/75">
                For each sorrow
              </div>
              <div className="mt-1 text-[17px] font-extrabold leading-snug">
                1 Our Father &amp; 7 Hail Marys
              </div>
              <div className="mt-2 text-[13px] font-bold underline underline-offset-2">
                See the full order →
              </div>
            </Link>
          </li>
        </ol>
      </section>

      {/* The promises */}
      <section aria-labelledby="promises-heading" className="mt-14 pt-10 border-t border-border">
        <h2
          id="promises-heading"
          className="text-[clamp(1.5rem,2vw+0.5rem,2rem)] font-extrabold tracking-tight text-text mb-2"
        >
          The Promises of the Devotion
        </h2>

        <div className="mt-5 rounded-xl border border-accent/25 bg-accent-soft/60 p-6 sm:p-7">
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent mb-2">
            The promise of Kibeho
          </div>
          <p className="prayer">
            Through Marie Claire Mukangango, Our Lady asked that the Rosary of
            the Seven Sorrows be made known again throughout the world. To all
            who pray it sincerely, meditating on her sorrows, she promised the
            grace of <strong>true repentance</strong> — a heart truly sorry for
            sin, freed from its guilt, and turned back to God.
          </p>
          <Link
            href="/kibeho"
            className="mt-3 inline-block text-[13px] font-bold text-accent hover:underline underline-offset-2"
          >
            The story of Kibeho →
          </Link>
        </div>

        <h3 className="mt-10 text-[19px] font-extrabold tracking-tight text-text">
          The Seven Graces
        </h3>
        <p className="prose text-text-muted mt-1">
          According to tradition, Our Lady revealed to St. Bridget of Sweden
          (14th century) that she grants seven graces to those who honor her
          each day by praying seven Hail Marys while meditating on her tears
          and sorrows.
        </p>
        <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 list-none p-0">
          {SEVEN_GRACES.map((g, i) => (
            <li
              key={i}
              className={`rounded-lg border border-border bg-surface px-4 py-3.5 ${
                i === SEVEN_GRACES.length - 1 ? "md:col-span-2" : ""
              }`}
            >
              <div className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent text-[12px] font-extrabold tabular-nums"
                >
                  {i + 1}
                </span>
                <p className="text-[14.5px] leading-relaxed text-text">{g}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-[12px] text-text-muted italic">
          A devotional tradition recognized in Catholic piety; not part of the
          deposit of faith.
        </p>
      </section>
    </article>
  );
}
