import Image from "next/image";
import { person, roles, statement, stage, footerArt, services, servicesIntro, stats, works, beats, strip, about, philosophy, process, toolkit, faq, closing } from "./content";

// Text that rises letter by letter out of a clip. --b is the base delay, --s the per-letter step.
const Clip = ({ text, b, s, className = "" }) => (
  <span className={`clip ${className}`} style={{ "--b": b, "--s": s }}>
    <span className="sr">{text}</span>
    {[...text].map((ch, i) => <span className="ch" aria-hidden="true" style={{ "--i": i }} key={i}>{ch}</span>)}
  </span>
);

// The big name: one span per letter, grouped by word, so fx.js can push letters around the pointer.
const Name = ({ lines, ...rest }) => {
  let n = 0;
  return (
    <span className="nm" aria-hidden="true" {...rest}>
      {lines.map((line, l) => (
        <span className="nm-line" key={l}>
          {line.split(/( )/).map((word, k) => word === " "
            ? <span className="sp" style={{ "--i": n++ }} key={k}> </span>
            : <span data-word key={k}>{[...word].map((ch) => { const i = n++; return <span data-idx={i} style={{ "--i": i }} key={i}>{ch}</span>; })}</span>)}
        </span>
      ))}
    </span>
  );
};

const Icon = ({ children }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="#242424" strokeWidth="3.5" strokeLinecap="round" aria-hidden="true">{children}</svg>
);

// A plain section from the copy doc: number and heading on the left, content on the right.
const Sec = ({ no, title, intro, id, children }) => (
  <section className="sec" id={id}>
    <div className="sec-head reveal" data-io="0.3" suppressHydrationWarning>
      <span className="no">({no})</span>
      {/* one clip per word, so long headings wrap between words */}
      <h2 className="display">{title.split(" ").map((w, i) => <Clip text={w} b={`${0.1 + i * 0.12}s`} s="30ms" key={i} />)}</h2>
      {intro && <p className="fade">{intro}</p>}
    </div>
    <div className="sec-body">{children}</div>
  </section>
);
const Rows = ({ rows, numbered }) => (
  <ol className="rows">
    {rows.map(([name, text], i) => (
      <li className="reveal" data-io="0.3" key={name} suppressHydrationWarning>
        {numbered && <span className="no">{String(i + 1).padStart(2, "0")}</span>}
        <b className="display">{name}</b>
        <p>{text}</p>
      </li>
    ))}
  </ol>
);

const CURVE = "M 2 0 L 2 30 C 2 80 -20 230 -150 150 S -300 360 -500 200 S -800 440 -1470 370 S -2200 300 -3200 360";
const total = statement.flat().length;

// Motion.js writes scroll state onto these nodes, sometimes before the streamed page hydrates: hence suppressHydrationWarning.
export default function Home() {
  let word = 0;
  return (
    <>
      <div className="stage" aria-hidden="true" suppressHydrationWarning>
        <canvas className="grid-dots" data-dots="live" suppressHydrationWarning />
        <div className="scribble">
          <svg viewBox="0 0 1000 240" fill="none" preserveAspectRatio="none">
            <path d="M10 200C60 120 130 30 190 20c40-6-60 150-20 190 50 40 190-180 250-170 40 8-30 130 20 150 60 20 170-190 250-180 50 8-40 120 10 130 70 12 150-110 280-90" stroke="#fff" strokeWidth="16" strokeLinecap="round" />
          </svg>
        </div>
        {/* three pieces of work stand where a portrait would go: swap for a cut-out portrait when there is one */}
        <div className="portrait fan">
          {stage.map((p) => <Image src={p.src} width={p.w} height={p.h} sizes="30vw" alt="" key={p.src} />)}
        </div>
      </div>
      <div className="veil" aria-hidden="true" suppressHydrationWarning />

      <main id="top">
        <section className="hero" data-chip={person.chip.join("|")} suppressHydrationWarning>
          <div className="hchip" aria-hidden="true" suppressHydrationWarning><span><b /><i /></span></div>
          <div className="hero-grid" />
          <div className="sig">
            <svg viewBox="0 0 191 42" fill="none" aria-hidden="true">
              <path pathLength="1" d="M2 38C30 30 70 6 96 3c-8 9-20 20-17 24 4 4 14-12 20-10 4 2-2 9 3 9 5 0 8-8 13-7 4 1 0 6 5 6s9-6 14-5c4 1 1 5 6 5 8 0 20-3 45-3" stroke="#e48f5b" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="hero-title">
            <p className="hero-label"><Clip text={person.role} /></p>
            <h1 className="name display" aria-label={`${person.first} ${person.last}`}>
              <Name lines={[person.first, person.last]} data-name="hero" suppressHydrationWarning />
            </h1>
            <p className="hero-label"><Clip text={person.place} /></p>
            <div className="hero-side l"><i /><Clip text={person.role} /></div>
            <div className="hero-side r"><Clip text={person.place} /><i /></div>
          </div>
        </section>

        <div className="stairs" suppressHydrationWarning><i /><i /><i /><i /><i /></div>

        <div className="roles reveal" data-io="0.5" suppressHydrationWarning>
          <div className="roles-row">
            {roles.map((r, i) => <span className="pill" style={{ "--i": i }} key={r}>{r}</span>)}
          </div>
        </div>

        <div className="about-wrap" data-p="about" suppressHydrationWarning>
          <section className="about">
            <canvas className="grid-dots fade-out" data-dots="live" data-base="50,50,50" data-hover="80,80,80" suppressHydrationWarning />
            {/* bare logo shapes with a fake extrusion: the mark is stacked behind itself, darker, to read as thickness */}
            <span className="obj a fig" aria-hidden="true">
              <svg viewBox="0 0 46 65"><defs><g id="fig"><path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" /><path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" /><path fill="#ff7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" /><path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" /><path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" /></g></defs><g className="side">{[8, 7, 6, 5, 4, 3, 2, 1].map((d) => <use href="#fig" x={d} y={d} key={d} />)}</g><use href="#fig" /></svg>
            </span>
            <span className="obj b slab ps" aria-hidden="true">Ps</span><span className="obj c slab ai" aria-hidden="true">Ai</span>
            <i className="about-line l" />
            <p className="statement" style={{ "--u": 0.45 / total }}>
              {statement.map((line, l) => (
                <span key={l}>
                  {l > 0 && <> <br /></>}
                  {line.map((w) => {
                    const i = word++;
                    if (i === 0) return <b key={i}>{w} </b>;
                    if (i < total - 1) return <span className="w" style={{ "--i": i }} key={i}>{w} </span>;
                    return (
                      <span className="w" style={{ "--i": i }} key={i}>{w.slice(0, -1)}
                        <span className="tail">{w.slice(-1)}
                          <svg className="curve" viewBox="0 0 200 600" fill="none" aria-hidden="true">
                            {Array.from({ length: 12 }, (_, k) => <path d={CURVE} stroke="#f7f1ed" strokeWidth={8 + (k / 11) * 8} strokeDasharray="0 99999" key={k} suppressHydrationWarning />)}
                          </svg>
                        </span>
                      </span>
                    );
                  })}
                </span>
              ))}
            </p>
            <i className="about-line r" />
          </section>
        </div>

        <div className="svc-wrap" id="services" data-p="pin" data-steps={services.length} style={{ "--n": services.length, "--step": "110vh" }} suppressHydrationWarning>
          <section className="svc reveal" data-io="0.3" suppressHydrationWarning>
            <svg className="edge" viewBox="0 0 1440 76" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 0h1440v66l-40 4-70-5-90 6-120-4-60 5-150-6-110 5-90-3-130 6-100-5-140 4-120-6-110 5-110-3z" fill="#242424" />
            </svg>
            <div className="svc-body">
              <div className="svc-left">
                <p className="svc-intro">
                  {servicesIntro.split(" ").map((w, i) => <span className="clip" key={i}><span className="ch" style={{ "--i": i }}>{w}</span></span>)}
                </p>
                <ul className="svc-list display">
                  {services.map((s, i) => <li className={i ? "" : "on"} key={s.name} suppressHydrationWarning><Clip text={s.name} b={`${1.2 + 0.15 * i}s`} /></li>)}
                </ul>
              </div>
              <div className="svc-right">
                <a className="svc-card" href="#works" aria-label="View all works below">
                  <div className="svc-zoom" suppressHydrationWarning>
                    {services.map((s, i) => <div className={`shot${i ? "" : " on"}`} key={s.name} suppressHydrationWarning><Image src={s.image} fill sizes="(max-width: 767px) 90vw, 36vw" alt="" /></div>)}
                  </div>
                  <i className="svc-cover" suppressHydrationWarning /><i className="svc-open" />
                  <span className="svc-cur" aria-hidden="true" suppressHydrationWarning>
                    <span>View all works<br />below
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M16 15l-4 4M8 15l4 4" /></svg>
                    </span>
                  </span>
                </a>
                <div className="svc-notes">
                  {services.map((s, i) => <div className={`svc-note${i ? "" : " on"}`} key={s.name} suppressHydrationWarning><p>{s.text}</p><p className="tagline">{s.tags}</p></div>)}
                </div>
              </div>
            </div>
          </section>
        </div>

        <section className="works" id="works" suppressHydrationWarning>
          <div className="wchip" aria-hidden="true" suppressHydrationWarning>
            <span>View gallery
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#242424" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
            </span>
          </div>
          <div className="works-head reveal" data-io="0.3" suppressHydrationWarning>
            <h2 className="display"><Clip text="Selected" b="0.1s" /> <Clip text="work" b="0.42s" /></h2>
            <p className="fade">{works.length} disciplines, one standard. Open any of them to see every piece.</p>
            <dl className="stats fade">
              {stats.map(([n, label]) => <div key={label}><dt className="display">{n}</dt><dd>{label}</dd></div>)}
            </dl>
          </div>
          <div className="grid">
            {works.map((w) => (
              <a className="cell reveal" data-io="0.3" href={`/works/${w.slug}`} data-wipe key={w.slug} suppressHydrationWarning>
                <div className="shot"><Image src={w.cover} fill sizes="(max-width: 767px) 100vw, 45vw" alt="" /></div>
                <Clip className="year" text={`${String(w.items.length).padStart(2, "0")} pieces`} b="0.1s" s="30ms" />
                <span className="logo-wrap"><span className="cat display">{w.title}</span></span>
                <span className="label display fade">{w.tags}</span>
                <span className="chip">View gallery
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#242424" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg>
                </span>
              </a>
            ))}
            <a className="cell cta reveal" data-io="0.3" href="#footer" suppressHydrationWarning>
              <Clip className="year" text="Your project" b="0.1s" s="30ms" />
              <span className="logo-wrap"><span className="cat display">Start a project</span></span>
              <span className="label display fade">{closing.note}</span>
            </a>
            <i className="plus" style={{ top: "33.333%" }} /><i className="plus" style={{ top: "66.667%" }} />
          </div>
        </section>

        <section className="beats reveal" data-io="0.3" suppressHydrationWarning>
          <p>{beats.map((b, i) => <span className="fade" style={{ "--i": i }} key={b}>{b} </span>)}</p>
          <div className="strip display" aria-hidden="true">
            {/* the list is printed twice so the loop has no seam */}
            <div>{[...strip, ...strip].map((s, i) => <span key={i}>{s}</span>)}</div>
          </div>
        </section>

        <Sec no="04" title="Hi, I'm Heebah." id="about">
          <div className="bio">
            <div className="bio-img reveal" data-io="0.2" suppressHydrationWarning><Image src={about.image} fill sizes="(max-width: 767px) 90vw, 30vw" alt="Brand guidelines sheet for Kestrel Capital" /></div>
            <div className="bio-text reveal" data-io="0.2" suppressHydrationWarning>
              <p className="lead-in fade">{about.lead}</p>
              {about.text.map((t) => <p className="fade" key={t}>{t}</p>)}
              <a className="btn fade" href="#footer">Start a project</a>
            </div>
          </div>
        </Sec>
        <Sec no="05" title="What guides my work" intro={philosophy.intro}><Rows rows={philosophy.rows} /></Sec>
        <Sec no="06" title="How a project runs" intro={process.intro}><Rows rows={process.rows} numbered /></Sec>
        <Sec no="07" title="Toolkit">
          <ol className="rows tools">
            {toolkit.map(([name, tools]) => (
              <li className="reveal" data-io="0.3" key={name} suppressHydrationWarning>
                <b className="display">{name}</b>
                <ul className="tags">{tools.map((t) => <li key={t}>{t}</li>)}</ul>
              </li>
            ))}
          </ol>
        </Sec>
        <Sec no="09" title="Good questions">
          <div className="faq">
            {faq.map(([q, a]) => <details key={q}><summary>{q}<i aria-hidden="true" /></summary><p>{a}</p></details>)}
          </div>
        </Sec>

        <footer className="footer reveal" id="footer" data-p="enter" data-io="0.3" suppressHydrationWarning>
          <canvas className="grid-dots shift" data-dots="still" suppressHydrationWarning />
          <div className="stairs"><i /><i /><i /><i /><i /></div>
          <div className="footer-in shift">
            <div className="footer-top">
              <div className="footer-name display"><Name lines={[person.first, person.last]} data-name="footer" suppressHydrationWarning /></div>
              {/* the character assembles here: swap footerArt in content.js for other art */}
              <div className="figure"><canvas data-assemble={footerArt} suppressHydrationWarning /></div>
            </div>
            <div className="footer-rule"><i /><i /></div>
            <div className="footer-low">
              <div className="footer-row">
                <div>
                  <p className="lead"><Clip text={closing.lead} b="1.8s" s="30ms" /></p>
                  <div className="headline display">
                    <Clip text={closing.headline[0]} b="1.92s" s="30ms" />
                    <Clip text={closing.headline[1]} b="2.04s" s="30ms" />
                  </div>
                </div>
                <div className="reach">
                  <p><Clip text="Start a project" b="1.8s" s="30ms" /></p>
                  <div className="icons">
                    <div className="soc">
                      <span className="clip"><a className="ch" style={{ "--b": "2.1s" }} href={person.links.upwork} aria-label="Hire me on Upwork"><Icon><rect x="8" y="8" width="32" height="32" rx="9" /><path d="M16 18v8a5 5 0 0 0 10 0v-8m0 6c2 3 4 4 6 4a4 4 0 0 0 0-9c-3 0-5 3-6 10" /></Icon></a></span>
                      <span className="clip"><a className="ch" style={{ "--b": "2.2s" }} href={person.links.linkedin} aria-label="LinkedIn"><Icon><rect x="8" y="8" width="32" height="32" rx="9" /><path d="M17 22v10M17 16v.5M24 32V22m0 5c0-6 8-6 8 0v5" /></Icon></a></span>
                    </div>
                    <span className="clip mail-clip">
                      <button className="mail ch" style={{ "--b": "2.3s" }} data-mail={person.mail} aria-label={`Copy email address ${person.mail}`}>
                        <span>{person.mail.split("@")[0]}</span>
                        <Icon><circle cx="24" cy="24" r="8" /><path d="M32 16v10c0 6 10 5 10-2A18 18 0 1 0 34 39" /></Icon>
                        <span>{person.mail.split("@")[1]}</span>
                      </button>
                    </span>
                  </div>
                </div>
              </div>
              <p className="footer-note fade">{closing.text} <b>{closing.note}</b></p>
              <div className="credits"><p>© 2026 Heebah Ali. All rights reserved.</p><p><a href="#top">Back to top ↑</a></p></div>
            </div>
          </div>
        </footer>
      </main>

      <div className="tip" aria-hidden="true" suppressHydrationWarning>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg>
        <span>Copy ID</span>
      </div>
      <div className="toast" role="status" suppressHydrationWarning />
    </>
  );
}
