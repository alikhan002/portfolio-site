import { Geist, Unbounded } from "next/font/google";
import "./globals.css";
import Motion from "./Motion";

const text = Geist({ variable: "--font-text", subsets: ["latin"] });
const display = Unbounded({ variable: "--font-display", subsets: ["latin"], weight: "500" });

export const metadata = {
  title: "Sample N Surname — Portfolio",
  description: "Portfolio layout study with stand-in content.",
};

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
            {/* eslint-disable @next/next/no-html-link-for-pages */}
            <div className="menu-items display">
              <a href="/#top"><span>Home</span></a>
              <a href="/#works"><span>Works</span></a>
              <a href="/#footer"><span>Contact</span></a>
            </div>
            {/* eslint-enable @next/next/no-html-link-for-pages */}
            <button className="menu-bar" aria-expanded="false" aria-label="Toggle menu">
              <span>Menu</span>
              <span className="menu-icon"><i /><i /></span>
            </button>
          </div>
        </nav>
        <div className="cursor" aria-hidden="true"><span /></div>
        <div className="wipe" aria-hidden="true" />
        <Motion />
      </body>
    </html>
  );
}
