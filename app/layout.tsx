import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { default: "Project feedback | Raj Mehta", template: "%s | Raj Mehta" },
  description: "A short, permission-based project closeout form for Raj Mehta clients.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <nav className="nav"><div className="container nav-inner"><Link href="/feedback" className="brand"><span className="brand-mark">RM</span><span className="brand-copy">Raj Mehta <small>Client closeout</small></span></Link><span className="nav-note">Private by default · 2-3 minutes</span></div></nav>
    {children}
    <footer className="footer"><div className="container footer-grid"><p>Thank you for helping me close the project well. Your response stays private unless you approve publication.</p><Link href="/feedback" className="text-link">Back to feedback</Link></div></footer>
  </body></html>;
}
