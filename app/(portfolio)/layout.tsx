import { Analytics } from "@vercel/analytics/next";
import { Inter_Tight } from "next/font/google";
import Link from "next/link";
import "./portfolio.css";

const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"] });

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`portfolio ${interTight.variable}`}>
      <header>
        <Link href="/">Yaniv Tsoref</Link>
        <nav aria-label="Main">
          <Link href="/#work">Work</Link>
          <Link href="/#experience">Experience</Link>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      {children}
      <footer id="contact">
        <h2>Available now, remote from Portugal</h2>
        <p className="links">
          <a href="mailto:hello@yantso.com">hello@yantso.com</a>
          <a href="https://www.linkedin.com/in/yanivtsoref/">LinkedIn</a>
        </p>
        <small>Yaniv Tsoref, Lagos, Portugal</small>
      </footer>
      <Analytics />
    </div>
  );
}
