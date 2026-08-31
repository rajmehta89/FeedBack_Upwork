import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, BadgeCheck, CheckCircle2, ExternalLink } from "lucide-react";
import { getApprovedFeedbackById } from "@/lib/feedback";
import { TechBadges } from "@/components/TechBadges";
import type { Feedback } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function StoryPage({params}:{params:Promise<{id:string}>}){
  const {id}=await params; let story:Feedback|null=null; try{story=await getApprovedFeedbackById(id)}catch{} if(!story) notFound();
  const ratingRows = [["Overall",story.rating],["Communication",story.communicationRating],["Quality",story.qualityRating],["Reliability",story.speedRating]];
  return <main className="container story-detail section"><Link href="/testimonials" className="text-link"><ArrowLeft size={16}/> Back to client stories</Link><div className="story-hero"><div><div className="kicker">{story.service}</div><h1 className="page-title">{story.projectTitle}</h1><p className="lead">A client-verified snapshot of the engagement, contribution, experience and outcome.</p><TechBadges items={story.technologies||[]}/></div><div className="card client-summary"><div className="verified"><BadgeCheck size={16}/> Approved client feedback</div><div className="stars large">{"★".repeat(story.rating)}</div><strong>{story.showName?story.clientName:"Verified client"}</strong><span className="muted">{story.showCompany&&story.company?story.company:story.role||"Client"}</span>{story.showWebsite&&story.website&&<a href={story.website.startsWith("http")?story.website:`https://${story.website}`} target="_blank" rel="noreferrer" className="text-link">Visit website <ExternalLink size={14}/></a>}</div></div>

  <div className="story-detail-grid"><article className="card story-main"><span className="kicker">In their words</span><blockquote>“{story.testimonial}”</blockquote>{story.favoritePart&&<section><h3>What stood out</h3><p>{story.favoritePart}</p></section>}{story.outcome&&<section><h3>Outcome</h3><p>{story.outcome}</p></section>}{story.impactMetric&&<div className="result-box big"><span>Measured impact</span><strong>{story.impactMetric}</strong></div>}</article>
  <aside className="story-sidebar"><div className="card"><h3>Project snapshot</h3><dl className="detail-list"><div><dt>Service</dt><dd>{story.service}</dd></div>{story.projectDuration&&<div><dt>Duration</dt><dd>{story.projectDuration}</dd></div>}{story.industry&&<div><dt>Industry</dt><dd>{story.industry}</dd></div>}</dl></div>{story.helpedWith?.length>0&&<div className="card"><h3>Where I helped</h3><div className="help-list">{story.helpedWith.map((x:string)=><span key={x}><CheckCircle2 size={16}/>{x}</span>)}</div></div>}<div className="card"><h3>Client ratings</h3><div className="rating-summary">{ratingRows.map(([label,value])=><div key={String(label)}><span>{label}</span><strong>{value}/5</strong></div>)}</div></div></aside></div></main>;
}
