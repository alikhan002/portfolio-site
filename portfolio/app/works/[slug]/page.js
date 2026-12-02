import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { works } from "../../content";

export const generateStaticParams = () => works.map((w) => ({ slug: w.slug }));

// params must be read inside Suspense when Cache Components is on
export default function Page({ params }) {
  return <Suspense><Gallery params={params} /></Suspense>;
}

// One gallery per discipline: every image from that folder, with the title and note taken from its file name.
async function Gallery({ params }) {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  if (!work) notFound();
  return (
    <main className="case">
      {/* plain anchor on purpose: Motion.js runs the wipe transition before routing */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a className="crumb" href="/#works" data-wipe>
        <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="#242424" strokeWidth="2" aria-hidden="true"><path d="M8 1 2 8l6 7" /></svg>
        <span>Work / <b>{work.title}</b></span>
      </a>
      <header className="case-head">
        <h1 className="display">{work.title}</h1>
        <div className="case-meta"><p className="label display">{work.tags}</p><p className="year">{work.items.length} pieces</p></div>
      </header>
      <p className="case-lead">{work.line}</p>
      <div className="gal" style={{ "--cols": work.cols }}>
        {work.items.map((p, i) => (
          <figure key={p.src}>
            <Image src={p.src} width={p.w} height={p.h} sizes={`(max-width: 767px) 100vw, ${Math.round(90 / work.cols)}vw`} alt={`${p.title}${p.note ? `, ${p.note}` : ""}`} priority={i < work.cols} />
            <figcaption><b>{p.title}</b>{p.note && <span>{p.note}</span>}</figcaption>
          </figure>
        ))}
      </div>
    </main>
  );
}
