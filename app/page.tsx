import Link from "next/link";
import { ArrowRight, BadgeCheck, BarChart3, BriefcaseBusiness, CheckCircle2, MessageSquareQuote, ShieldCheck, Sparkles } from "lucide-react";
import { getApprovedFeedback } from "@/lib/feedback";
import type { Feedback } from "@/lib/types";
import { TechBadges } from "@/components/TechBadges";

export const dynamic = "force-dynamic";

export default async function Home() {
  let testimonials: Feedback[] = [];
  try { testimonials = await getApprovedFeedback(6); } catch { testimonials = []; }
  const featured = testimonials[0];

  return <main>
    <section className="container hero">
      <div className="hero-copy">
        <span className="eyebrow"><Sparkles size={14}/> Built from real client outcomes</span>
        <h1>Proof of work that makes the next client say yes.</h1>
        <p className="lead">I help teams turn ideas, broken flows, and ambitious product goals into fast, thoughtful digital products. This site documents what I worked on, how I helped, the stack behind it, and what clients actually experienced.</p>
        <div className="hero-actions"><Link className="btn btn-primary btn-lg" href="/testimonials">Explore client stories <ArrowRight size={18}/></Link><Link className="btn btn-secondary btn-lg" href="/feedback">Leave project feedback</Link></div>
        <div className="trust-row"><span><ShieldCheck size={17}/> Permission-based testimonials</span><span><BadgeCheck size={17}/> Project context included</span><span><BarChart3 size={17}/> Outcomes over vague praise</span></div>
      </div>
      <div className="hero-proof-wrap">
        <div className="hero-glow"/>
        <article className="hero-card">
          <div className="proof-top"><span className="verified"><BadgeCheck size={16}/> Client proof</span><span className="stars">★★★★★</span></div>
          <p className="quote">“{featured?.testimonial || "Communication was sharp, technical decisions were clear, and the final product felt significantly more polished than where we started."}”</p>
          {featured?.impactMetric && <div className="impact-chip">Result: {featured.impactMetric}</div>}
          <TechBadges items={featured?.technologies?.length ? featured.technologies : ["Next.js","React","TypeScript","MongoDB","Vercel"]} limit={5}/>
          <div className="person"><div className="avatar">{featured?.showName ? featured.clientName?.slice(0,2).toUpperCase() : "VC"}</div><div><strong>{featured?.showName ? featured.clientName : "Verified client"}</strong><div className="muted">{featured?.showCompany && featured.company ? featured.company : featured?.service || "Product engagement"}</div></div></div>
        </article>
        <div className="floating-card floating-a"><CheckCircle2 size={18}/><span><strong>Structured proof</strong><small>Problem → work → outcome</small></span></div>
        <div className="floating-card floating-b"><BriefcaseBusiness size={18}/><span><strong>Real project context</strong><small>Stack, service & contribution</small></span></div>
      </div>
    </section>

    <section className="logo-strip"><div className="container"><p>TECHNOLOGIES I CAN DOCUMENT ACROSS CLIENT WORK</p><TechBadges items={["Next.js","React","TypeScript","Node.js","MongoDB","PostgreSQL","Tailwind CSS","Figma","Stripe","AWS","Vercel","Docker"]}/></div></section>

    <section className="section" id="why"><div className="container">
      <div className="section-head"><div className="kicker">Why this is different</div><h2>Not a wall of five-star quotes. A library of evidence.</h2><p className="lead">Future clients need enough detail to picture the same result for themselves. Each story can show the challenge, your contribution, technologies, outcome, and client experience.</p></div>
      <div className="grid-3 feature-grid">
        <div className="card feature-card"><div className="feature-icon"><BriefcaseBusiness/></div><h3>Project context</h3><p className="muted">Service, duration, company context, technologies and exactly where I contributed.</p></div>
        <div className="card feature-card"><div className="feature-icon"><BarChart3/></div><h3>Outcome proof</h3><p className="muted">Launch wins, time saved, speed improvements, conversion gains and other concrete outcomes.</p></div>
        <div className="card feature-card"><div className="feature-icon"><MessageSquareQuote/></div><h3>Client voice</h3><p className="muted">Testimonials are published only with explicit permission and reviewed before going live.</p></div>
      </div>
    </div></section>

    {testimonials.length > 0 && <section className="section proof-section"><div className="container"><div className="section-head row-head"><div><div className="kicker">Recent proof</div><h2>What clients say after shipping.</h2></div><Link href="/testimonials" className="text-link">View all stories <ArrowRight size={16}/></Link></div><div className="grid-3">{testimonials.slice(0,3).map(t=><article className="card testimonial-card" key={t._id}><div className="testimonial-meta"><span className="stars">{"★".repeat(t.rating)}</span><span className="verified"><BadgeCheck size={14}/> Approved</span></div><div className="quote-sm">“{t.testimonial}”</div>{t.impactMetric&&<div className="result-box"><span>Result</span><strong>{t.impactMetric}</strong></div>}<TechBadges items={t.technologies||[]} limit={4}/><div className="testimonial-footer"><div><strong>{t.showName?t.clientName:"Verified client"}</strong><span>{t.showCompany&&t.company?t.company:t.service}</span></div><Link href={`/stories/${t._id}`} className="icon-link" aria-label="Read client story"><ArrowRight size={17}/></Link></div></article>)}</div></div></section>}

    <section className="section"><div className="container cta-panel"><div><div className="kicker">Finished a project with me?</div><h2>Your feedback can help shape what I build next.</h2><p className="lead">It takes a few minutes, includes a private improvement section, and gives you complete control over what can appear publicly.</p></div><Link className="btn btn-primary btn-lg" href="/feedback">Share feedback <ArrowRight size={18}/></Link></div></section>
  </main>;
}
