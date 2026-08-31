"use client";

import { useActionState, useMemo, useState } from "react";
import type { ChangeEvent, ReactNode } from "react";
import { CheckCircle2, ChevronLeft, ChevronRight, LockKeyhole, Sparkles } from "lucide-react";
import { submitFeedback } from "@/app/feedback/actions";

const services = [
  "Web development", "SaaS / web app", "Landing page", "UI/UX design", "Backend / API",
  "E-commerce", "Automation", "Performance / SEO", "Consulting", "Other"
];
const steps = ["Project", "Experience", "Permission"];

function Rating({ name, label, required = false }: { name: string; label: string; required?: boolean }) {
  return <div className="field"><label>{label}{required ? " *" : ""}</label><div className="rating">{[1, 2, 3, 4, 5].map((n) => <label key={n}><input type="radio" name={name} value={n} required={required} /><span aria-label={`${n} out of 5`}>★</span></label>)}</div></div>;
}

function Choice({ name, children }: { name: string; children: ReactNode }) {
  return <label className="check"><input type="checkbox" name={name} />{children}</label>;
}

export default function FeedbackForm() {
  const [state, action, pending] = useActionState(submitFeedback, { ok: false, message: "" });
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState("");
  const progress = useMemo(() => `${Math.round((step / steps.length) * 100)}%`, [step]);
  const updateService = (event: ChangeEvent<HTMLSelectElement>) => setSelectedService(event.target.value);

  return <form action={action} className="feedback-layout">
    <aside className="form-sidebar card">
      <div><span className="eyebrow"><Sparkles size={14} /> 2-3 minutes</span><h3>A useful close to the project.</h3><p className="muted">Tell the story in plain language. I review everything before anything appears in the portfolio.</p></div>
      <div className="progress-track"><span style={{ width: progress }} /></div>
      <div className="step-list">{steps.map((label, index) => <button type="button" key={label} onClick={() => setStep(index + 1)} className={`step-item ${step === index + 1 ? "active" : ""} ${step > index + 1 ? "done" : ""}`}><span>{step > index + 1 ? <CheckCircle2 size={16} /> : index + 1}</span>{label}</button>)}</div>
      <div className="privacy-note"><LockKeyhole size={16} /><span>Private improvement notes never appear publicly.</span></div>
    </aside>

    <div className="card form-card">
      {state.message && <div className={state.ok ? "notice" : "error"}>{state.message}</div>}
      {state.ok ? <div className="success-state"><div className="success-icon"><CheckCircle2 size={34} /></div><h2>Feedback received.</h2><p className="lead">Thank you. Your response gives the project a proper ending and helps me improve the next one.</p></div> : <>
        <input name="companyFax" className="honeypot" tabIndex={-1} autoComplete="off" />

        <section className={step === 1 ? "form-step active" : "form-step"}>
          <div className="form-step-head"><span className="kicker">Step 1 of 3</span><h2>What did we complete?</h2><p className="muted">Fields marked * are the only required ones. If a detail does not apply, leave it blank.</p></div>
          <div className="field-grid">
            <div className="field"><label>Your name *</label><input name="clientName" required placeholder="Jane Smith" /></div>
            <div className="field"><label>Work email *</label><input type="email" name="email" required placeholder="jane@company.com" /></div>
            <div className="field"><label>Company</label><input name="company" placeholder="Company name" /></div>
            <div className="field"><label>Your role</label><input name="role" placeholder="Founder, product manager..." /></div>
            <div className="field full"><label>Project or engagement *</label><input name="projectTitle" required placeholder="SaaS dashboard redesign" /></div>
            <div className="field full"><label>Main service <span className="label-optional">optional</span></label><select name="service" value={selectedService} onChange={updateService}><option value="">Not sure / skip</option>{services.map((service) => <option key={service}>{service}</option>)}</select></div>
          </div>
          <input type="hidden" name="technologies" value="" /><input type="hidden" name="helpedWith" value="" />
        </section>

        <section className={step === 2 ? "form-step active" : "form-step"}>
          <div className="form-step-head"><span className="kicker">Step 2 of 3</span><h2>What was it like to work together?</h2><p className="muted">Overall rating and a short note are enough. The detailed ratings are optional.</p></div>
          <div className="field-grid rating-grid"><Rating name="rating" label="Overall experience" required /><Rating name="communicationRating" label="Communication" /><Rating name="qualityRating" label="Quality of work" /><Rating name="speedRating" label="Reliability & speed" /></div>
          <div className="field full space-top"><label>What would you tell someone considering this work? *</label><span className="field-help">A useful shape: the challenge, what changed, and what stood out.</span><textarea name="testimonial" required minLength={25} placeholder="We needed to... The biggest difference was..." /></div>
          <div className="field full"><label>What changed because of the work?</label><textarea name="outcome" placeholder="Faster, clearer, more stable, launch-ready..." /></div>
          <div className="field full"><label>Measurable impact <span className="label-optional">optional</span></label><input name="impactMetric" placeholder="e.g. 10 hours/week saved" /></div>
          <div className="field full"><label>Private: anything I could improve?</label><textarea name="improvement" placeholder="This is for me only." /></div>
          <div className="choice-row"><Choice name="wouldRecommend">I would recommend working with you</Choice><Choice name="workAgain">I would work with you again</Choice></div>
        </section>

        <section className={step === 3 ? "form-step active" : "form-step"}>
          <div className="form-step-head"><span className="kicker">Step 3 of 3</span><h2>Choose what I can share.</h2><p className="muted">Nothing goes live automatically. I review every approved response before it reaches the portfolio.</p></div>
          <div className="permission-stack">
            <label className="permission-card"><input type="checkbox" name="permissionToPublish" /><div><strong>Publish my testimonial</strong><span>Allows the testimonial and project name to appear in the portfolio.</span></div></label>
            <label className="permission-card"><input type="checkbox" name="showName" /><div><strong>Show my name</strong><span>Otherwise the portfolio says “Verified client”.</span></div></label>
            <label className="permission-card"><input type="checkbox" name="showCompany" /><div><strong>Show my company</strong><span>Only if you are comfortable connecting it to the project.</span></div></label>
          </div>
          <input type="hidden" name="website" value="" /><input type="hidden" name="industry" value="" /><input type="hidden" name="projectDuration" value="" /><input type="hidden" name="favoritePart" value="" /><input type="hidden" name="showWebsite" value="" />
        </section>

        <div className="form-nav"><button type="button" className="btn btn-secondary" onClick={() => setStep((current) => Math.max(1, current - 1))} disabled={step === 1}><ChevronLeft size={17} /> Back</button>{step < steps.length ? <button type="button" className="btn btn-primary" onClick={() => setStep((current) => Math.min(steps.length, current + 1))}>Continue <ChevronRight size={17} /></button> : <button className="btn btn-primary" type="submit" disabled={pending}>{pending ? "Saving..." : "Submit feedback"}</button>}</div>
      </>}
    </div>
  </form>;
}
