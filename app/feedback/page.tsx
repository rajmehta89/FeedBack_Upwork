import FeedbackForm from "@/components/FeedbackForm";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Project feedback", description: "Share a short project closeout, testimonial and private improvement note." };

export default function FeedbackPage(){return <main className="container form-shell"><div className="section-head feedback-intro"><div className="kicker">Project closeout</div><h1 className="page-title">A few words about the work we completed together.</h1><p className="lead">This takes two to three minutes. Your private notes help me improve, and nothing is published without your permission.</p></div><FeedbackForm/></main>}
