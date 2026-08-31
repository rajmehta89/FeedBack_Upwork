import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { getApprovedFeedback } from "@/lib/feedback";
import { TechBadges } from "@/components/TechBadges";
import type { Feedback } from "@/lib/types";
export const dynamic="force-dynamic";
export const metadata = { title: "Client stories | Proofboard", description: "Approved client testimonials with project context, technologies and outcomes." };

export default async function Testimonials(){
  let items:Feedback[]=[]; try{items=await getApprovedFeedback(100)}catch{}
  return <main className="container section testimonials-page"><div className="section-head"><div className="kicker">Client stories</div><h1 className="page-title">Specific feedback from real project work.</h1><p className="lead">Every published story includes permission from the client and enough context to understand what was actually delivered.</p></div>
  {items.length===0?<div className="card empty-state"><BadgeCheck size={34}/><h3>No public stories yet.</h3><p className="muted">Approved testimonials will appear here automatically.</p></div>:<div className="story-grid">{items.map(t=><article className="card story-card" key={t._id}><div className="testimonial-meta"><span className="stars">{"★".repeat(t.rating)}</span><span className="verified"><BadgeCheck size={14}/> Verified feedback</span></div><div><span className="kicker">{t.service}</span><h2>{t.projectTitle}</h2></div><p className="quote-sm">“{t.testimonial}”</p>{t.outcome&&<div className="story-outcome"><span>What changed</span><p>{t.outcome}</p></div>}{t.impactMetric&&<div className="result-box"><span>Measured impact</span><strong>{t.impactMetric}</strong></div>}<TechBadges items={t.technologies||[]} limit={6}/><div className="testimonial-footer"><div><strong>{t.showName?t.clientName:"Verified client"}</strong><span>{t.showCompany&&t.company?t.company:(t.role||t.service)}</span></div><Link href={`/stories/${t._id}`} className="text-link">Full story <ArrowRight size={16}/></Link></div></article>)}</div>}</main>;
}
