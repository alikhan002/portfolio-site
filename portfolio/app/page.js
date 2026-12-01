import { person, roles, statement, services, works } from "./content";

// one mask per letter so the line rises in a stagger
const Letters = ({ text }) =>
  [...text].map((ch, i) => (
    <span className="mask" key={i} style={{ "--i": i }}>
      <span>{ch === " " ? " " : ch}</span>
    </span>
  ));

const Rule = ({ stroke = "#242424", children }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="3.5" aria-hidden="true">{children}</svg>
);

// Motion.js writes scroll state onto these nodes, sometimes before the streamed page hydrates: hence suppressHydrationWarning.
export default function Home() {
  let word = 0;
  return (
    <>
      <div className="stage" aria-hidden="true" suppressHydrationWarning>
        <div className="dots" />
        <div className="scribble">
          <svg viewBox="0 0 1000 240" fill="none" preserveAspectRatio="none">
            <path d="M10 200C60 120 130 30 190 20c40-6-60 150-20 190 50 40 190-180 250-170 40 8-30 130 20 150 60 20 170-190 250-180 50 8-40 120 10 130 70 12 150-110 280-90" stroke="#fff" strokeWidth="16" strokeLinecap="round" />
          </svg>
        </div>
        <div className="portrait">
          {/* stand-in: replace with a cut-out portrait, bottom aligned, about 934 × 918 */}
          <svg viewBox="0 0 934 918">
            <circle cx="467" cy="250" r="200" fill="#e3c93f" />
            <path d="M67 918c0-250 170-420 400-420s400 170 400 420z" fill="#e3c93f" />
            <text x="467" y="790" textAnchor="middle" fontSize="28" fill="#242424">Portrait stand-in, 934 × 918</text>
          </svg>
        </div>
      </div>

      <main id="top">
        <section className="hero reveal" suppressHydrationWarning data-cursor="Scroll to explore!">
          <div className="hero-grid" />
          <div className="sig">
            <svg viewBox="0 0 191 42" fill="none" aria-hidden="true">
              <path d="M2 38C30 30 70 6 96 3c-8 9-20 20-17 24 4 4 14-12 20-10 4 2-2 9 3 9 5 0 8-8 13-7 4 1 0 6 5 6s9-6 14-5c4 1 1 5 6 5 8 0 20-3 45-3" stroke="#e8915a" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <div className="hero-title">
            <p className="hero-label"><span className="mask"><span>{person.role}</span></span></p>
            <h1 className="name display" aria-label={`${person.first} ${person.last}`}>
              <span aria-hidden="true"><Letters text={person.first} /></span>
              <span aria-hidden="true"><Letters text={person.last} /></span>
            </h1>
            <p className="hero-label"><span className="mask"><span>{person.place}</span></span></p>
            <div className="hero-side l"><i /><span className="mask" style={{ "--i": 12 }}><span>{person.role}</span></span></div>
            <div className="hero-side r"><span className="mask" style={{ "--i": 12 }}><span>{person.place}</span></span><i /></div>
          </div>
        </section>

        <div className="stairs" data-p="enter" suppressHydrationWarning><i /><i /><i /><i /><i /></div>

        <div className="roles reveal" suppressHydrationWarning>
          <div className="roles-row">
            {roles.map((r, i) => <span className="pill fade" style={{ "--i": i }} key={r}>{r}</span>)}
          </div>
        </div>

        <div className="about-wrap" data-p="pin" suppressHydrationWarning>
          <section className="about">
            <div className="dots light" />
            <i className="obj a" /><i className="obj b" /><i className="obj c" />
            <i className="about-line l" />
            <p className="statement">
              {statement.map((line, l) => (
                <span key={l} style={{ opacity: 1 }}>
                  {l > 0 && <> <br /></>}
                  {line.map((w) => {
                    const i = word++;
                    const last = l === statement.length - 1 && w === line[line.length - 1];
                    const inner = last ? (
                      <span className="tail" key={i}>{w}
                        <svg className="curve" viewBox="0 0 1000 300" fill="none" preserveAspectRatio="none" aria-hidden="true">
                          <path pathLength="1" d="M995 10c5 90-20 130-70 130-60 0-80-40-130-30-60 12-90 80-150 70-70-12-90-70-170-60C330 138 200 280 0 290" stroke="#f7f1ed" strokeWidth="6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                        </svg>
                      </span>
                    ) : (
                      <span key={i} style={{ "--i": i }}>{w} </span>
                    );
                    return i === 0 ? <b key={i}>{inner}</b> : inner;
                  })}
                </span>
              ))}
            </p>
            <i className="about-line r" />
          </section>
        </div>

        <div className="svc-wrap" data-p="pin" data-steps="3" suppressHydrationWarning>
          <section className="svc">
            <svg className="edge" viewBox="0 0 1440 76" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 0h1440v66l-40 4-70-5-90 6-120-4-60 5-150-6-110 5-90-3-130 6-100-5-140 4-120-6-110 5-110-3z" fill="#242424" />
            </svg>
            <div className="svc-body">
              <div className="svc-left">
                <p className="svc-intro">Placeholder sentence that leads into the list below</p>
                <ul className="svc-list display">
                  {services.map((s, i) => <li className={i ? "" : "on"} key={s}>{s}</li>)}
                </ul>
              </div>
              <div className="svc-right">
                <a className="svc-card" href="#works" data-cursor="View all works below" data-cursor-dark>
                  {services.map((s, i) => <div className={`shot t${i + 1}${i ? "" : " on"}`} key={s}>Project image, 3:2</div>)}
                </a>
              </div>
            </div>
          </section>
        </div>

        <section className="works reveal" id="works" suppressHydrationWarning>
          <div className="works-head">
            <h2 className="display"><span className="mask"><span>Sample projects</span></span></h2>
            <p className="fade">One stand-in sentence about the range of work shown here, kept to the same length so the line breaks hold.</p>
          </div>
          <div className="grid">
            {works.map((w) => (
              <a className="cell" href={`/works/${w.slug}`} data-wipe key={w.slug}>
                <div className={`shot ${w.tint}`} />
                <span className="year">{w.year}</span>
                <span className="logo" style={{ width: w.logoWidth }}>Client logo</span>
                <span className="label display">{w.label}</span>
                <span className="chip">View project
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none" stroke="#242424" aria-hidden="true"><path d="M1 7 7 1M2 1h5v5" /></svg>
                </span>
              </a>
            ))}
            <i className="plus" style={{ top: "33.333%" }} /><i className="plus" style={{ top: "66.667%" }} />
          </div>
        </section>

        <footer className="footer reveal" id="footer" data-p="enter" suppressHydrationWarning>
          <div className="dots" />
          <div className="stairs"><i /><i /><i /><i /><i /></div>
          <div className="footer-in">
            <div className="footer-top">
              <div className="footer-name display" aria-hidden="true"><span>{person.first}</span><span>{person.last}</span></div>
              <div className="figure">
                {/* stand-in: replace with your own character art */}
                <svg viewBox="0 0 200 400" aria-hidden="true">
                  <rect x="60" y="10" width="80" height="80" rx="40" fill="#242424" />
                  <rect x="45" y="100" width="110" height="150" rx="24" fill="#242424" />
                  <rect x="58" y="258" width="36" height="132" rx="12" fill="#242424" />
                  <rect x="106" y="258" width="36" height="132" rx="12" fill="#242424" />
                </svg>
              </div>
            </div>
            <div className="footer-rule"><i /><i /></div>
            <div className="footer-low">
              <div className="footer-row">
                <div>
                  <p className="lead"><span className="mask"><span>Closing line goes here</span></span></p>
                  <div className="headline display">
                    <span className="mask" style={{ "--i": 3 }}><span>Stand-in headline</span></span>
                    <span className="mask" style={{ "--i": 6 }}><span>for the footer</span></span>
                  </div>
                </div>
                <div className="reach">
                  <p>Contact</p>
                  <div className="icons">
                    <a href="#" aria-label="Social profile one"><Rule><rect x="8" y="8" width="32" height="32" rx="9" /><circle cx="24" cy="24" r="7" /></Rule></a>
                    <a href="#" aria-label="Social profile two"><Rule><rect x="8" y="8" width="32" height="32" rx="9" /><path d="M17 22v10M24 32V22m0 5c0-6 8-6 8 0v5" /></Rule></a>
                    <button className="mail" data-mail={person.mail} data-cursor="Copy ID" data-cursor-dark aria-label={`Copy email address ${person.mail}`}>
                      <span>{person.mail.split("@")[0]}</span>
                      <Rule><circle cx="24" cy="24" r="8" /><path d="M32 16v10c0 6 10 5 10-2A18 18 0 1 0 34 39" /></Rule>
                      <span>{person.mail.split("@")[1]}</span>
                    </button>
                  </div>
                </div>
              </div>
              <div className="credits"><p>Designed in <b>Figma</b></p><p>Built with <b>Next.js</b></p></div>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
