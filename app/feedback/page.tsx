import FeedbackForm from "@/components/FeedbackForm";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Leave feedback | Proofboard", description: "Share project feedback, outcomes and a testimonial." };

export default function FeedbackPage(){return <main className="container form-shell"><div className="section-head feedback-intro"><div className="kicker">Client feedback</div><h1 className="page-title">Help me document the work we did together.</h1><p className="lead">A few specific answers are more useful than a generic review. Your private notes help me improve; anything public is only used with your permission.</p></div><FeedbackForm/></main>}
