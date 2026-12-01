import { Suspense } from "react";
import { notFound } from "next/navigation";
import { works } from "../../content";

export const generateStaticParams = () => works.map((w) => ({ slug: w.slug }));

// params must be read inside Suspense when Cache Components is on
export default function Page({ params }) {
  return <Suspense><Work params={params} /></Suspense>;
}

async function Work({ params }) {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  if (!work) notFound();
  const n = works.indexOf(work) + 1;
  return (
    <main className="case">
      {/* plain anchor on purpose: Motion.js runs the wipe transition before routing */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a className="crumb" href="/#works" data-wipe>
        <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="#242424" strokeWidth="2" aria-hidden="true"><path d="M8 1 2 8l6 7" /></svg>
        <span>Projects / <b>Project {n}</b></span>
      </a>
      <header className="case-head">
        <span className="logo">Client logo</span>
        <div className="case-meta"><p className="label display">{work.label}</p><p className="year">{work.year}</p></div>
      </header>
      <p className="case-lead">Stand-in lead paragraph for project {n}. Say what the product is, who uses it and what the work changed, in three or four lines at this size.</p>
      <h3>Services:</h3>
      <ul className="tags"><li>Service one</li><li>Service two</li><li>Service three</li><li>Service four</li></ul>
      <div className="cols">
        <div><h3>Challenge:</h3><p>Stand-in paragraph describing the problem the project set out to solve, kept to roughly five lines at this column width.</p></div>
        <div><h3>Role:</h3><p>Stand-in paragraph describing your part in the project, kept to roughly three lines at this column width.</p></div>
      </div>
      <div className={`shot block ${work.tint}`}>Project banner, 16:9</div>
      <div className="shot block t2">Project image, 16:9</div>
    </main>
  );
}
