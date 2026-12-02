import { Geist, Unbounded } from "next/font/google";
import "./globals.css";
import "./extra.css";
import Motion from "./Motion";

const text = Geist({ variable: "--font-text", subsets: ["latin"] });
const display = Unbounded({ variable: "--font-display", subsets: ["latin"], weight: "500" });

export const metadata = {
  title: "Heebah Ali — Brand & Packaging Design",
  description: "Senior graphic designer in Brooklyn. Brand identity, packaging, editorial, books and print.",
};

const links = [["Home", "/#top"], ["Services", "/#services"], ["Work", "/#works"], ["About", "/#about"], ["Contact", "/#footer"]];

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${text.variable} ${display.variable}`}>
      <body>
        <i className="rule l" />
        <i className="rule r" />
        {children}
        <nav className="menu" aria-label="Main">
          <div className="menu-box">
            {/* plain anchors on purpose: Motion.js intercepts them to run the wipe transition before routing */}
            <div className="menu-items display">
              {links.map(([label, href], n) => (
                <a href={href} aria-label={label} style={{ "--n": n }} key={label}>
                  {/* each letter is stacked twice so it can roll up on hover */}
                  {[...label].map((ch, i) => <span className="l" aria-hidden="true" style={{ "--i": i }} key={i}><span><b>{ch}</b><b>{ch}</b></span></span>)}
                </a>
              ))}
            </div>
            <button className="menu-bar" aria-expanded="false" aria-label="Toggle menu">
              <span>Menu</span>
              <span className="menu-icon"><i /><i /></span>
            </button>
          </div>
        </nav>
        <div className="wipe" aria-hidden="true" />
        <Motion />
      </body>
    </html>
  );
}
