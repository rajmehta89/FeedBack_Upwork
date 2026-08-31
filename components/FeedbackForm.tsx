"use client";

import { useActionState, useMemo, useState } from "react";
import { submitFeedback } from "@/app/feedback/actions";
import { CheckCircle2, ChevronLeft, ChevronRight, LockKeyhole, Sparkles } from "lucide-react";
import { TechBadge } from "./TechBadges";

const tech = ["Next.js","React","TypeScript","JavaScript","Node.js","MongoDB","PostgreSQL","Tailwind CSS","Figma","Stripe","AWS","Vercel","Shopify","WordPress","Docker","Prisma"];
const helped = ["Product strategy","UI/UX design","Frontend development","Backend / API","Database","Performance","SEO","Bug fixing","Deployment","Automation","Code quality","Technical guidance"];
const services = ["Web development","SaaS / web app","Landing page","UI/UX design","Backend / API","E-commerce","Automation","Performance / SEO","Consulting","Other"];

function Rating({name,label,helper}:{name:string,label:string,helper?:string}) {
  return <div className="field"><label>{label}</label>{helper&&<span className="field-help">{helper}</span>}<div className="rating">{[1,2,3,4,5].map(n=><label key={n}><input type="radio" name={name} value={n} required/><span aria-label={`${n} out of 5`}>★</span></label>)}</div></div>;
}

export default function FeedbackForm() {
  const [state, action, pending] = useActionState(submitFeedback, {ok:false,message:""});
  const [step, setStep] = useState(1);
  const [selectedTech, setSelectedTech] = useState<string[]>([]);
  const [selectedHelp, setSelectedHelp] = useState<string[]>([]);
  const progress = useMemo(() => `${Math.round((step/5)*100)}%`, [step]);
  const toggle = (value:string, setter:React.Dispatch<React.SetStateAction<string[]>>) => setter(prev => prev.includes(value) ? prev.filter(x=>x!==value) : [...prev,value]);

  return <form action={action} className="feedback-layout">
    <aside className="form-sidebar card">
      <div><span className="eyebrow"><Sparkles size={14}/> 4–6 minutes</span><h3>Your feedback becomes better proof.</h3><p className="muted">Specific details help me improve my work and, only with permission, help future clients understand what working together is actually like.</p></div>
      <div className="progress-track"><span style={{width:progress}} /></div>
      <div className="step-list">{["About you","Project","Experience","Results","Permission"].map((x,i)=><button type="button" key={x} onClick={()=>setStep(i+1)} className={`step-item ${step===i+1?"active":""} ${step>i+1?"done":""}`}><span>{step>i+1?<CheckCircle2 size={16}/>:i+1}</span>{x}</button>)}</div>
      <div className="privacy-note"><LockKeyhole size={16}/><span>Private improvement notes are never shown publicly.</span></div>
    </aside>

    <div className="card form-card">
      {state.message && <div className={state.ok?"notice":"error"}>{state.message}</div>}
      {state.ok ? <div className="success-state"><div className="success-icon"><CheckCircle2 size={34}/></div><h2>Feedback received.</h2><p className="lead">Thank you for taking the time. Your detailed response helps me build better work and better case studies.</p></div> : <>
      <input name="companyFax" className="honeypot" tabIndex={-1} autoComplete="off" />

      <section className={step===1?"form-step active":"form-step"}>
        <div className="form-step-head"><span className="kicker">Step 1 of 5</span><h2>First, a little about you.</h2><p className="muted">This lets me add useful context to the project story.</p></div>
        <div className="field-grid">
          <div className="field"><label>Your name *</label><input name="clientName" required placeholder="Jane Smith"/></div>
          <div className="field"><label>Work email *</label><input type="email" name="email" required placeholder="jane@company.com"/></div>
          <div className="field"><label>Company</label><input name="company" placeholder="Company name"/></div>
          <div className="field"><label>Your role</label><input name="role" placeholder="Founder, Product Manager..."/></div>
          <div className="field"><label>Industry</label><input name="industry" placeholder="Fintech, SaaS, Healthcare..."/></div>
          <div className="field"><label>Website</label><input name="website" placeholder="https://company.com"/></div>
        </div>
      </section>

      <section className={step===2?"form-step active":"form-step"}>
        <div className="form-step-head"><span className="kicker">Step 2 of 5</span><h2>What did we work on?</h2><p className="muted">This turns a testimonial into credible project proof.</p></div>
        <div className="field-grid">
          <div className="field"><label>Project / engagement *</label><input name="projectTitle" required placeholder="SaaS dashboard redesign"/></div>
          <div className="field"><label>Main service *</label><select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map(x=><option key={x}>{x}</option>)}</select></div>
          <div className="field full"><label>Project duration</label><select name="projectDuration" defaultValue=""><option value="">Select duration</option>{["Under 1 week","1–2 weeks","2–4 weeks","1–3 months","3–6 months","6+ months","Ongoing"].map(x=><option key={x}>{x}</option>)}</select></div>
          <div className="field full"><label>Technologies used</label><span className="field-help">Choose everything relevant.</span><div className="tech-picker">{tech.map(x=><label className={`tech-option ${selectedTech.includes(x)?"selected":""}`} key={x}><input type="checkbox" name="technologies" value={x} onChange={()=>toggle(x,setSelectedTech)}/><TechBadge name={x}/></label>)}</div></div>
          <div className="field full"><label>Where did I help most?</label><div className="checkbox-grid">{helped.map(x=><label className={`check ${selectedHelp.includes(x)?"selected":""}`} key={x}><input type="checkbox" name="helpedWith" value={x} onChange={()=>toggle(x,setSelectedHelp)}/>{x}</label>)}</div></div>
        </div>
      </section>

      <section className={step===3?"form-step active":"form-step"}>
        <div className="form-step-head"><span className="kicker">Step 3 of 5</span><h2>How was the experience?</h2><p className="muted">These ratings stay private unless I intentionally summarize them.</p></div>
        <div className="field-grid rating-grid"><Rating name="rating" label="Overall experience *"/><Rating name="communicationRating" label="Communication *"/><Rating name="qualityRating" label="Quality of work *"/><Rating name="speedRating" label="Reliability & speed *"/></div>
        <div className="field full space-top"><label>Public testimonial *</label><span className="field-help">A useful formula: the challenge → what I did → what stood out → the result.</span><textarea name="testimonial" required minLength={25} placeholder="We needed to... The biggest difference was... I appreciated... The result was..."/></div>
        <div className="field full"><label>Favorite part of working together</label><textarea name="favoritePart" placeholder="Communication, speed, initiative, technical decisions, design quality..."/></div>
      </section>

      <section className={step===4?"form-step active":"form-step"}>
        <div className="form-step-head"><span className="kicker">Step 4 of 5</span><h2>What changed because of the work?</h2><p className="muted">Results make a testimonial far more persuasive than praise alone.</p></div>
        <div className="field full"><label>Outcome or improvement</label><textarea name="outcome" placeholder="What became faster, easier, clearer, more profitable, more stable, or launch-ready?"/></div>
        <div className="field full"><label>Measurable impact</label><span className="field-help">Optional — use a real number only if you are comfortable sharing it.</span><input name="impactMetric" placeholder="e.g. 42% faster load time, 10 hrs/week saved, 2x conversion rate"/></div>
        <div className="field full"><label>Private: anything I could improve?</label><textarea name="improvement" placeholder="This is for me only and will never appear on the public testimonial page."/></div>
        <div className="choice-row"><label className="check"><input type="checkbox" name="wouldRecommend"/>I would recommend working with you</label><label className="check"><input type="checkbox" name="workAgain"/>I would work with you again</label></div>
      </section>

      <section className={step===5?"form-step active":"form-step"}>
        <div className="form-step-head"><span className="kicker">Step 5 of 5</span><h2>You control what can be published.</h2><p className="muted">Nothing is published automatically. I review every response first.</p></div>
        <div className="permission-stack">
          <label className="permission-card"><input type="checkbox" name="permissionToPublish"/><div><strong>You may publish my testimonial</strong><span>This allows the testimonial and project context to appear on the portfolio.</span></div></label>
          <label className="permission-card"><input type="checkbox" name="showName"/><div><strong>Show my name</strong><span>Otherwise the public page will say “Verified client”.</span></div></label>
          <label className="permission-card"><input type="checkbox" name="showCompany"/><div><strong>Show my company</strong><span>Only if you are comfortable associating the company with the project.</span></div></label>
          <label className="permission-card"><input type="checkbox" name="showWebsite"/><div><strong>Link to my website</strong><span>Useful for credibility and gives your company a backlink.</span></div></label>
        </div>
      </section>

      <div className="form-nav">
        <button type="button" className="btn btn-secondary" onClick={()=>setStep(s=>Math.max(1,s-1))} disabled={step===1}><ChevronLeft size={17}/> Back</button>
        {step<5 ? <button type="button" className="btn btn-primary" onClick={()=>setStep(s=>Math.min(5,s+1))}>Continue <ChevronRight size={17}/></button> : <button className="btn btn-primary" type="submit" disabled={pending}>{pending?"Saving feedback...":"Submit feedback"}</button>}
      </div></>}
    </div>
  </form>;
}
