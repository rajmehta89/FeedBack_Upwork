import { BarChart3, CheckCircle2, MessageSquareQuote, Star, Users } from "lucide-react";
import { getAllFeedback } from "@/lib/feedback";
import { TechBadges } from "@/components/TechBadges";
import { approveAction } from "./actions";
import type { Feedback } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function Admin({ searchParams }: { searchParams: Promise<{ key?: string }> }) {
  const { key } = await searchParams;
  const valid = Boolean(key && key === process.env.ADMIN_KEY);
  if (!valid) return <main className="container section"><div className="card access-card"><h2>Private review</h2><p className="muted">Use your private admin URL with <code>?key=YOUR_ADMIN_KEY</code>.</p></div></main>;

  let items: Feedback[] = [];
  try { items = await getAllFeedback(); } catch { /* The empty state explains the next step. */ }
  const avg = items.length ? (items.reduce((sum, item) => sum + (item.rating || 0), 0) / items.length).toFixed(1) : "-";
  const publishable = items.filter((item) => item.permissionToPublish).length;
  const approved = items.filter((item) => item.approved).length;
  const recommend = items.length ? Math.round(items.filter((item) => item.wouldRecommend).length / items.length * 100) : 0;

  return <main className="container section admin-page">
    <div className="section-head row-head"><div><div className="kicker">Private review</div><h1 className="page-title">Closeout responses.</h1><p className="lead">Review feedback, keep improvement notes private, and approve only the responses you want to use.</p></div></div>
    <div className="stat-grid"><div className="stat-card card"><Users /><span>Responses</span><strong>{items.length}</strong></div><div className="stat-card card"><Star /><span>Avg. rating</span><strong>{avg}</strong></div><div className="stat-card card"><MessageSquareQuote /><span>Publishable</span><strong>{publishable}</strong></div><div className="stat-card card"><CheckCircle2 /><span>Approved</span><strong>{approved}</strong></div><div className="stat-card card"><BarChart3 /><span>Would recommend</span><strong>{recommend}%</strong></div></div>
    <div className="admin-list">{items.map((item) => <article className="card admin-row" key={item._id}><div><div className="pill-row"><span className="pill">{item.service}</span><span className="pill">{item.rating}/5</span><span className={`pill ${item.permissionToPublish ? "positive" : ""}`}>{item.permissionToPublish ? "Publish allowed" : "Private only"}</span></div><h3>{item.projectTitle}</h3><p className="admin-quote">&quot;{item.testimonial}&quot;</p><p className="muted"><strong>{item.clientName}</strong> · {item.email}{item.company ? ` · ${item.company}` : ""}</p>{item.outcome && <div className="admin-note"><strong>Outcome</strong><p>{item.outcome}</p></div>}{item.impactMetric && <div className="result-box"><span>Impact</span><strong>{item.impactMetric}</strong></div>}<TechBadges items={item.technologies || []} limit={8} />{item.improvement && <div className="private-note"><strong>Private improvement note</strong><p>{item.improvement}</p></div>}</div><div className="admin-actions"><form action={approveAction}><input type="hidden" name="adminKey" value={key} /><input type="hidden" name="id" value={item._id} /><input type="hidden" name="value" value={String(!item.approved)} /><button className="btn btn-secondary" type="submit">{item.approved ? "Unpublish" : "Approve"}</button></form></div></article>)}{items.length === 0 && <div className="card empty-state"><h3>No submissions yet.</h3><p className="muted">Send the feedback link to your first client.</p></div>}</div>
  </main>;
}
