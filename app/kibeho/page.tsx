import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DownloadPdfButton } from "@/components/DownloadPdfButton";
import {
  KIBEHO_MESSAGES,
  KIBEHO_PRAYER,
  KIBEHO_PRAYER_CLOSING,
  KIBEHO_TIMELINE,
  VISIONARIES,
} from "@/lib/sorrows";

const description =
  "Our Lady of Kibeho, Mother of the Word: the apparitions in Rwanda (1981–1989), the three visionaries, her messages, the warning of 1982, the Church’s approval in 2001, and why she asked for the Seven Sorrows Rosary.";

export const metadata: Metadata = {
  title: "Our Lady of Kibeho",
  description,
  alternates: { canonical: "/kibeho" },
  openGraph: {
    title: "Our Lady of Kibeho, Mother of the Word",
    description,
    url: "/kibeho",
    type: "article",
    images: [{ url: "/ourLadyOfKibeho.jpg", alt: "Our Lady of Kibeho" }],
  },
};

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="text-[clamp(1.5rem,2vw+0.5rem,2rem)] font-extrabold tracking-tight text-accent mb-4"
    >
      {children}
    </h2>
  );
}

export default function KibehoPage() {
  return (
    <article>
      {/* Hero */}
      <header className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-7 sm:gap-9 items-start mb-14">
        <div>
          <div className="relative aspect-[350/479] rounded-xl overflow-hidden ring-1 ring-border shadow-sm bg-accent-soft">
            <Image
              src="/ourLadyOfKibeho.jpg"
              alt="The statue of Our Lady of Kibeho at the shrine in Rwanda, in a white gown and blue veil, hands joined in prayer"
              fill
              priority
              sizes="(min-width: 768px) 280px, 100vw"
              className="object-cover"
            />
          </div>
          <dl className="mt-4 space-y-2 text-[13px]">
            {[
              ["Where", "Kibeho, southern Rwanda"],
              ["Title", "Nyina wa Jambo (Mother of the Word)"],
              ["Apparitions", "1981 – 1989"],
              ["Approved", "29 June 2001"],
              ["Feast", "28 November"],
            ].map(([k, v]) => (
              <div key={k} className="flex gap-2">
                <dt className="w-24 shrink-0 font-bold uppercase tracking-[0.1em] text-text-muted text-[11px] pt-0.5">
                  {k}
                </dt>
                <dd className="text-text">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <div className="eyebrow mb-2">Our Lady of Kibeho</div>
          <h1 className="text-[clamp(2rem,3vw+1rem,3.25rem)] font-extrabold leading-[1.05] text-accent tracking-tight mb-5">
            Mother of the Word
          </h1>
          <div className="prose text-text">
            <p>
              On 28 November 1981, in a small village on a hill in southern
              Rwanda, the Blessed Virgin Mary appeared to a schoolgirl and
              called herself <em>Nyina wa Jambo</em>, which is Kinyarwanda for
              “Mother of the Word.” Over the following years she spoke to three young
              women at Kibeho College, calling the world to prayer from the
              heart, to repentance, and to conversion.
            </p>
            <p>
              Kibeho is the first and only Marian apparition in Africa
              recognized by the Catholic Church. And it was here that Our
              Lady asked for an old, half-forgotten devotion to be prayed again
              all over the world: the Rosary of the Seven Sorrows.
            </p>
          </div>
          <blockquote className="mt-6 font-serif text-[1.25rem] leading-snug italic text-text border-l-[3px] border-gold pl-5">
            “Ndi Nyina wa Jambo.” <br />
            “I am the Mother of the Word.”
          </blockquote>
        </div>
      </header>

      <div className="space-y-16">
        {/* Visionaries */}
        <section aria-labelledby="visionaries">
          <H2 id="visionaries">The three visionaries</H2>
          <p className="prose text-text-muted mb-6">
            Several people in the area reported visions in those years. The
            Church, after long study, recognized the apparitions to three
            students of Kibeho College.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {VISIONARIES.map((v) => (
              <div key={v.name} className="rounded-xl border border-border bg-surface p-5">
                <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-gold">
                  {v.first}
                </div>
                <h3 className="mt-1 text-[17px] font-extrabold text-text">{v.name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-text-muted">{v.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Messages */}
        <section aria-labelledby="messages">
          <H2 id="messages">What she asked of us</H2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {KIBEHO_MESSAGES.map((m) => (
              <div key={m.title} className="rounded-xl border border-border bg-surface-alt p-5">
                <h3 className="text-[16px] font-extrabold text-accent">{m.title}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-text">{m.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* The warning */}
        <section aria-labelledby="warning" className="rounded-xl bg-accent-strong text-white p-6 sm:p-9">
          <h2 id="warning" className="text-[clamp(1.5rem,2vw+0.5rem,2rem)] font-extrabold tracking-tight mb-4">
            15 August 1982: the warning
          </h2>
          <div className="max-w-[680px] space-y-4 text-[1.0625rem] leading-[1.75] text-white/90">
            <p>
              On the feast of the Assumption, a large crowd gathered at Kibeho
              expecting a joyful apparition. Instead the visionaries wept and
              trembled. They described terrifying visions: a river of blood,
              people killing one another, bodies left without burial, trees
              in flames.
            </p>
            <p>
              Our Lady’s appeal was urgent: repent, convert, and pray while
              there is still time. Twelve years later, in 1994, the Rwandan
              genocide took the lives of hundreds of thousands of people, and
              Kibeho itself became a place of terrible suffering. Many came to
              understand the visions of 1982 as a mother’s warning, given in
              tears.
            </p>
          </div>
        </section>

        {/* The Seven Sorrows mission */}
        <section aria-labelledby="mission" className="grid grid-cols-1 md:grid-cols-[1fr_240px] gap-8 items-start">
          <div>
            <H2 id="mission">Why the Seven Sorrows?</H2>
            <div className="prose text-text">
              <p>
                To Marie Claire Mukangango, Our Lady entrusted a single
                mission: to make the Rosary of the Seven Sorrows known again
                throughout the world. It was not new, but it had been largely
                forgotten. Mary asked that it be prayed sincerely, meditating
                on her sorrows, and promised that those who did so would
                receive the grace of true repentance for their sins.
              </p>
              <p>
                Marie Claire, who had once laughed at the visionaries, became
                the devotion’s tireless messenger. Fittingly, her last
                apparition came on 15 September 1982, the feast of Our Lady
                of Sorrows.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/pray"
                className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-[14px] font-bold text-white hover:bg-accent-strong transition-colors"
              >
                Pray the Seven Sorrows Rosary
              </Link>
              <DownloadPdfButton />
            </div>
          </div>
          <div className="relative aspect-[390/574] w-48 md:w-full rounded-xl overflow-hidden ring-1 ring-border shadow-sm bg-accent-soft">
            <Image
              src="/ourLadyOfKibehoFace.jpg"
              alt="Close-up of the face of the statue of Our Lady of Kibeho"
              fill
              sizes="(min-width: 768px) 240px, 192px"
              className="object-cover"
            />
          </div>
        </section>

        {/* Older roots */}
        <section aria-labelledby="roots">
          <H2 id="roots">An ancient devotion</H2>
          <div className="prose text-text">
            <p>
              Devotion to the sorrows of Mary reaches back to the Gospel
              itself, to Simeon’s words, “and you yourself a sword will
              pierce.” In the thirteenth century the Seven Holy Founders of
              the Servite Order (the Servants of Mary) in Florence made the
              sorrows of Our Lady the heart of their life and spread the
              devotion of the seven sorrows, or <em>dolors</em>. Tradition
              also holds that Our Lady revealed to St. Bridget of Sweden seven
              graces for those who honor her tears and sorrows each day.
            </p>
            <p>
              The Church keeps the memorial of Our Lady of Sorrows on 15
              September, the day after the Exaltation of the Holy Cross. At
              Kibeho, Our Lady drew this old treasure out of the storehouse
              and gave it back to the world.
            </p>
          </div>
        </section>

        {/* Timeline */}
        <section aria-labelledby="timeline">
          <H2 id="timeline">Timeline</H2>
          <ol className="relative border-l-2 border-accent/25 ml-2 space-y-6 list-none p-0">
            {KIBEHO_TIMELINE.map((t) => (
              <li key={t.date} className="relative pl-7">
                <span aria-hidden="true" className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-accent bg-surface" />
                <div className="text-[13px] font-extrabold uppercase tracking-[0.1em] text-accent">
                  {t.date}
                </div>
                <p className="mt-0.5 text-[15px] leading-relaxed text-text max-w-[680px]">{t.event}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Approval */}
        <section aria-labelledby="approval">
          <H2 id="approval">Recognized by the Church</H2>
          <div className="prose text-text">
            <p>
              After nearly twenty years of investigation by medical and
              theological commissions, Bishop Augustin Misago of Gikongoro,
              in agreement with the Holy See, declared on 29 June 2001 that the
              apparitions to Alphonsine, Nathalie, and Marie Claire were
              worthy of belief. Today the Shrine of Our Lady of Kibeho
              welcomes pilgrims from across Africa and the world, especially
              on her feast, 28 November, the anniversary of the first
              apparition.
            </p>
          </div>
        </section>

        {/* Prayer */}
        <section aria-labelledby="kibeho-prayer" className="rounded-xl border border-border bg-surface p-6 sm:p-9">
          <div className="eyebrow mb-2">
            <span className="ornament">✦ ✦ ✦</span>
          </div>
          <h2 id="kibeho-prayer" className="text-[clamp(1.5rem,2vw+0.5rem,2rem)] font-extrabold tracking-tight text-accent mb-5">
            Prayer to Our Lady of Kibeho
          </h2>
          <div className="prayer">
            {KIBEHO_PRAYER.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p className="font-medium text-accent">{KIBEHO_PRAYER_CLOSING}</p>
          </div>
        </section>
      </div>
    </article>
  );
}
