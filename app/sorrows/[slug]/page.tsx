import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BeadCounter } from "@/components/BeadCounter";
import { DownloadPdfButton } from "@/components/DownloadPdfButton";
import { REFRAIN, SORROWS, sorrowBySlug } from "@/lib/sorrows";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return SORROWS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = sorrowBySlug(slug);
  if (!s) return {};
  const title = `The ${s.ordinal} Sorrow: ${s.title}`;
  return {
    title,
    description: s.reflection,
    alternates: { canonical: `/sorrows/${s.slug}` },
    openGraph: {
      title,
      description: s.reflection,
      url: `/sorrows/${s.slug}`,
      type: "article",
      images: [{ url: s.image, alt: s.imageAlt }],
    },
    twitter: { card: "summary_large_image", title, description: s.reflection, images: [s.image] },
  };
}

export default async function SorrowPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const s = sorrowBySlug(slug);
  if (!s) notFound();

  const idx = s.number - 1;
  const prev = idx > 0 ? SORROWS[idx - 1] : null;
  const next = idx < SORROWS.length - 1 ? SORROWS[idx + 1] : null;

  return (
    <article>
      <nav aria-label="Breadcrumb" className="mb-6">
        <Link
          href="/sorrows"
          className="text-[13px] font-bold text-text-muted hover:text-accent inline-flex items-center gap-1"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          All seven sorrows
        </Link>
      </nav>

      <header className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent text-[15px] font-extrabold">
            {s.number}
          </span>
          <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-sorrow">
            The {s.ordinal} Sword of Sorrow
          </span>
        </div>
        <h1 className="text-[clamp(2rem,3vw+1rem,3rem)] font-extrabold leading-[1.08] text-accent tracking-tight">
          {s.title}
        </h1>
        <div className="mt-2 text-[14px] font-bold text-text-muted">{s.scriptureRef}</div>
      </header>

      <figure className="mb-10">
        <div className="relative mx-auto max-w-3xl overflow-hidden rounded-xl ring-1 ring-border shadow-sm bg-accent-soft">
          <Image
            src={s.image}
            alt={s.imageAlt}
            width={s.imageWidth}
            height={s.imageHeight}
            priority
            sizes="(min-width: 768px) 768px, 100vw"
            className="h-auto w-full max-h-[70vh] object-contain"
          />
        </div>
        <figcaption className="mt-2 text-center text-[12px] text-text-muted italic">
          {s.imageCredit}
        </figcaption>
      </figure>

      <div className="mx-auto max-w-[680px] space-y-10">
        <section aria-labelledby="scripture">
          <h2 id="scripture" className="eyebrow mb-3">Scripture</h2>
          <figure>
            <blockquote className="font-serif text-[1.125rem] leading-[1.8] italic bg-scripture-bg border-l-[3px] border-scripture-border rounded-r px-6 py-5">
              {s.scriptureText}
            </blockquote>
            <figcaption className="scripture-citation">— {s.scriptureRef}</figcaption>
          </figure>
        </section>

        <section aria-labelledby="reflection">
          <h2 id="reflection" className="eyebrow mb-3">Reflection</h2>
          <p className="prose">{s.reflection}</p>
        </section>

        <section aria-labelledby="prayer" className="rounded-xl border border-border bg-surface p-6 sm:p-8">
          <h2 id="prayer" className="eyebrow mb-4">Prayer</h2>
          <div className="prayer">
            {s.prayer.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-7 pt-6 border-t border-border">
            <div className="text-[15px] font-extrabold text-text mb-3">
              Pray 1 Our Father and 7 Hail Marys
            </div>
            <BeadCounter count={7} label="Hail Mary" withOurFather />
            <p className="prayer mt-6 font-medium text-accent">{REFRAIN}</p>
          </div>
        </section>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/pray"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 text-[14px] font-bold text-accent hover:border-accent transition-colors"
          >
            The full chaplet, in order
          </Link>
          <DownloadPdfButton />
        </div>
      </div>

      <nav aria-label="Sorrow navigation" className="mt-14 pt-8 border-t border-border grid grid-cols-2 gap-3">
        {prev ? (
          <Link href={`/sorrows/${prev.slug}`} className="rounded-lg border border-border bg-surface p-4 hover:border-accent transition-colors">
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-text-muted">← {prev.ordinal} sorrow</div>
            <div className="mt-1 text-[15px] font-extrabold text-accent">{prev.shortTitle}</div>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/sorrows/${next.slug}`} className="rounded-lg border border-border bg-surface p-4 text-right hover:border-accent transition-colors">
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-text-muted">{next.ordinal} sorrow →</div>
            <div className="mt-1 text-[15px] font-extrabold text-accent">{next.shortTitle}</div>
          </Link>
        ) : (
          <Link href="/pray#closing" className="rounded-lg border border-border bg-surface p-4 text-right hover:border-accent transition-colors">
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-text-muted">Then →</div>
            <div className="mt-1 text-[15px] font-extrabold text-accent">Concluding prayer</div>
          </Link>
        )}
      </nav>
    </article>
  );
}
