import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BeadCounter } from "@/components/BeadCounter";
import { DownloadPdfButton } from "@/components/DownloadPdfButton";
import {
  ACT_OF_CONTRITION,
  CONCLUDING_PRAYER,
  FINAL_INVOCATION,
  HAIL_MARY,
  HOW_TO_PRAY,
  INTRODUCTORY_PRAYER,
  OUR_FATHER,
  REFRAIN,
  SIGN_OF_THE_CROSS,
  SORROWS,
} from "@/lib/sorrows";

const description =
  "How to pray the Rosary of the Seven Sorrows of Mary, as revived at Kibeho — every prayer in order, with a bead counter and a downloadable PDF for offline use.";

export const metadata: Metadata = {
  title: "How to Pray",
  description,
  alternates: { canonical: "/pray" },
  openGraph: { title: "How to pray the Seven Sorrows Rosary", description, url: "/pray", type: "website" },
};

function Rubric({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-sorrow">
      {children}
    </p>
  );
}

function Refrain() {
  return <p className="prayer font-medium text-accent">{REFRAIN}</p>;
}

function Block({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className="scroll-mt-24">
      <h3 id={id ? `${id}-title` : undefined} className="text-[19px] font-extrabold tracking-tight text-text mb-3">
        {title}
      </h3>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export default function PrayPage() {
  return (
    <article>
      <header className="grid grid-cols-1 md:grid-cols-[1fr_220px] gap-7 mb-10 items-start">
        <div>
          <div className="eyebrow mb-2">How to Pray</div>
          <h1 className="text-[clamp(2rem,3vw+1rem,3rem)] font-extrabold leading-[1.08] text-accent tracking-tight mb-4">
            The Rosary of the Seven Sorrows of Mary
          </h1>
          <p className="prose text-text">
            As taught by Our Lady of Kibeho. Every prayer is below, in order.
            Tap the beads as you go if it helps you keep count — or download
            the prayer booklet to pray offline.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <DownloadPdfButton variant="primary" />
            <Link
              href="/pray-along"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 text-[14px] font-bold text-accent hover:border-accent transition-colors"
            >
              Pray along with video
            </Link>
          </div>
        </div>
        <div className="relative aspect-[390/574] w-40 md:w-full rounded-xl overflow-hidden ring-1 ring-border shadow-sm bg-accent-soft order-first md:order-none">
          <Image
            src="/ourLadyOfKibehoFace.jpg"
            alt="The face of the statue of Our Lady of Kibeho, in a blue veil"
            fill
            priority
            sizes="(min-width: 768px) 220px, 160px"
            className="object-cover"
          />
        </div>
      </header>

      {/* At a glance */}
      <section aria-labelledby="glance" className="mb-12 rounded-xl border border-border bg-surface-alt p-6">
        <h2 id="glance" className="eyebrow mb-4">At a glance</h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none p-0">
          {HOW_TO_PRAY.map((h, i) => (
            <li key={h.step} className="flex gap-3">
              <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-white text-[12px] font-extrabold">
                {i + 1}
              </span>
              <div>
                <div className="text-[15px] font-extrabold text-text">{h.step}</div>
                <p className="text-[14px] leading-relaxed text-text-muted">{h.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="mx-auto max-w-[720px] space-y-14">
        {/* Opening */}
        <section aria-labelledby="opening" className="space-y-10">
          <h2 id="opening" className="text-[clamp(1.5rem,2vw+0.5rem,1.875rem)] font-extrabold tracking-tight text-accent">
            Opening prayers
          </h2>
          <Block title="The Sign of the Cross">
            <p className="prayer">{SIGN_OF_THE_CROSS}</p>
          </Block>
          <Block title="Introductory Prayer">
            <p className="prayer">{INTRODUCTORY_PRAYER}</p>
          </Block>
          <Block title="Act of Contrition">
            <p className="prayer">{ACT_OF_CONTRITION}</p>
          </Block>
          <Block title="Three Hail Marys">
            <Rubric>In honor of the tears of Our Lady</Rubric>
            <BeadCounter count={3} label="Hail Mary" />
            <Refrain />
          </Block>
        </section>

        {/* The sorrows */}
        <section aria-labelledby="the-sorrows" className="space-y-8">
          <h2 id="the-sorrows" className="text-[clamp(1.5rem,2vw+0.5rem,1.875rem)] font-extrabold tracking-tight text-accent">
            The seven sorrows
          </h2>
          {SORROWS.map((s) => (
            <section
              key={s.slug}
              id={`sorrow-${s.number}`}
              aria-labelledby={`sorrow-${s.number}-title`}
              className="scroll-mt-24 rounded-xl border border-border bg-surface p-6 sm:p-8"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg ring-1 ring-border">
                  <Image src={s.image} alt="" fill sizes="64px" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-sorrow">
                    The {s.ordinal} Sword of Sorrow
                  </div>
                  <h3 id={`sorrow-${s.number}-title`} className="text-[19px] font-extrabold leading-snug tracking-tight text-text">
                    {s.title}
                  </h3>
                  <div className="text-[13px] font-bold text-text-muted">{s.scriptureRef}</div>
                </div>
              </div>

              <p className="text-[15px] leading-relaxed text-text-muted italic mb-5">
                {s.reflection}
              </p>

              <div className="prayer">
                {s.prayer.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-border space-y-4">
                <Rubric>Pray 1 Our Father and 7 Hail Marys</Rubric>
                <BeadCounter count={7} label="Hail Mary" withOurFather />
                <Refrain />
              </div>

              <Link
                href={`/sorrows/${s.slug}`}
                className="mt-5 inline-block text-[13px] font-bold text-accent hover:underline underline-offset-2"
              >
                Scripture &amp; sacred art →
              </Link>
            </section>
          ))}
        </section>

        {/* Closing */}
        <section id="closing" aria-labelledby="closing-title" className="scroll-mt-24 space-y-10">
          <h2 id="closing-title" className="text-[clamp(1.5rem,2vw+0.5rem,1.875rem)] font-extrabold tracking-tight text-accent">
            Closing prayers
          </h2>
          <Block title="Concluding Prayer">
            <p className="prayer">{CONCLUDING_PRAYER}</p>
          </Block>
          <Block title="Three times, say">
            <p className="prayer font-medium text-accent">{FINAL_INVOCATION}</p>
            <BeadCounter count={3} label="Invocation" />
          </Block>
          <Block title="The Sign of the Cross">
            <p className="prayer">{SIGN_OF_THE_CROSS}</p>
          </Block>
        </section>

        {/* Common prayers */}
        <section aria-labelledby="common" className="rounded-xl border border-border bg-surface-alt p-6 sm:p-8 space-y-8">
          <h2 id="common" className="eyebrow">If you are new to these prayers</h2>
          <Block title="The Our Father">
            <p className="prayer">{OUR_FATHER}</p>
          </Block>
          <Block title="The Hail Mary">
            <p className="prayer">{HAIL_MARY}</p>
          </Block>
        </section>

        <section className="text-center">
          <p className="prose mx-auto text-text-muted mb-5">
            Keep the prayers with you — the booklet is a small PDF that opens
            on any phone or computer, with or without internet.
          </p>
          <DownloadPdfButton variant="primary" />
        </section>
      </div>
    </article>
  );
}
