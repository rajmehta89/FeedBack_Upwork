"use server";

import { insertFeedback } from "@/lib/feedback";
import { z } from "zod";

const schema = z.object({
  clientName: z.string().min(2).max(100), company: z.string().max(100).optional(), role: z.string().max(100).optional(),
  email: z.string().email(), website: z.string().max(200).optional(), industry: z.string().max(100).optional(),
  projectTitle: z.string().min(2).max(160), service: z.string().min(2).max(100), projectDuration: z.string().max(80).optional(),
  technologies: z.array(z.string()).max(24), helpedWith: z.array(z.string()).max(24),
  rating: z.number().int().min(1).max(5), communicationRating: z.number().int().min(1).max(5),
  qualityRating: z.number().int().min(1).max(5), speedRating: z.number().int().min(1).max(5),
  testimonial: z.string().min(25).max(1800), outcome: z.string().max(1200).optional(), impactMetric: z.string().max(300).optional(),
  favoritePart: z.string().max(1200).optional(), improvement: z.string().max(1200).optional(),
  wouldRecommend: z.boolean(), workAgain: z.boolean(), permissionToPublish: z.boolean(),
  showName: z.boolean(), showCompany: z.boolean(), showWebsite: z.boolean(),
});

export async function submitFeedback(_prev: unknown, formData: FormData) {
  const list = (name: string) => formData.getAll(name).map(String).filter(Boolean);
  const num = (name: string) => Number(formData.get(name) || 0);
  const str = (name: string) => String(formData.get(name) || "").trim();
  const bool = (name: string) => formData.get(name) === "on";

  // Honeypot: bots often fill hidden fields.
  if (str("companyFax")) return { ok: true, message: "Thank you — your feedback has been received." };

  const parsed = schema.safeParse({
    clientName: str("clientName"), company: str("company") || undefined, role: str("role") || undefined,
    email: str("email"), website: str("website") || undefined, industry: str("industry") || undefined,
    projectTitle: str("projectTitle"), service: str("service") || "General project work", projectDuration: str("projectDuration") || undefined,
    technologies: list("technologies"), helpedWith: list("helpedWith"), rating: num("rating"),
    communicationRating: num("communicationRating") || num("rating"), qualityRating: num("qualityRating") || num("rating"), speedRating: num("speedRating") || num("rating"),
    testimonial: str("testimonial"), outcome: str("outcome") || undefined, impactMetric: str("impactMetric") || undefined,
    favoritePart: str("favoritePart") || undefined, improvement: str("improvement") || undefined,
    wouldRecommend: bool("wouldRecommend"), workAgain: bool("workAgain"), permissionToPublish: bool("permissionToPublish"),
    showName: bool("showName"), showCompany: bool("showCompany"), showWebsite: bool("showWebsite"),
  });

  if (!parsed.success) return { ok:false, message:"Please review the highlighted information. Required fields, email, ratings, or testimonial length are invalid." };

  try {
    await insertFeedback(parsed.data);
    return { ok:true, message:"Thank you — your feedback is saved. I really appreciate the detail." };
  } catch {
    return { ok:false, message:"I couldn't save your feedback right now. Please try again." };
  }
}
