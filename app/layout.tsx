import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: { default: "Proofboard — Client Proof for Freelance Work", template: "%s — Proofboard" },
  description: "Structured client feedback, project outcomes, technology proof and permission-based testimonials for freelance work.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><nav className="nav"><div className="container nav-inner"><Link href="/" className="brand"><span className="brand-mark">P</span><span>Proofboard</span></Link><div className="nav-links"><Link href="/#why">How it works</Link><Link href="/testimonials">Client stories</Link><Link href="/feedback">Feedback</Link></div><Link href="/feedback" className="btn btn-primary nav-cta">Leave feedback <ArrowRight size={16}/></Link></div></nav>{children}<footer className="footer"><div className="container footer-grid"><div><Link href="/" className="brand"><span className="brand-mark">P</span><span>Proofboard</span></Link><p>Project proof built from real client feedback.</p></div><div className="footer-links"><Link href="/testimonials">Client stories</Link><Link href="/feedback">Leave feedback</Link></div></div></footer></body></html>;
}
