import "server-only";

import { ObjectId } from "mongodb";
import { getDb } from "./mongodb";
import { getSupabase, isSupabaseConfigured } from "./supabase";
import type { Feedback } from "./types";

type FeedbackInput = Omit<Feedback, "_id" | "createdAt" | "approved" | "featured">;

type SupabaseFeedbackRow = {
  id: string;
  client_name: string;
  company: string | null;
  role: string | null;
  email: string;
  website: string | null;
  industry: string | null;
  project_title: string;
  service: string;
  project_duration: string | null;
  technologies: string[];
  helped_with: string[];
  rating: number;
  communication_rating: number;
  quality_rating: number;
  speed_rating: number;
  testimonial: string;
  outcome: string | null;
  impact_metric: string | null;
  favorite_part: string | null;
  improvement: string | null;
  would_recommend: boolean;
  work_again: boolean;
  permission_to_publish: boolean;
  show_name: boolean;
  show_company: boolean;
  show_website: boolean;
  approved: boolean;
  featured: boolean;
  created_at: string;
};

function storage() {
  const configured = process.env.FEEDBACK_STORAGE?.toLowerCase();
  if (configured === "mongodb" || configured === "supabase") return configured;
  return isSupabaseConfigured() ? "supabase" : "mongodb";
}

function fromSupabase(row: SupabaseFeedbackRow): Feedback {
  return {
    _id: row.id,
    clientName: row.client_name,
    company: row.company ?? undefined,
    role: row.role ?? undefined,
    email: row.email,
    website: row.website ?? undefined,
    industry: row.industry ?? undefined,
    projectTitle: row.project_title,
    service: row.service,
    projectDuration: row.project_duration ?? undefined,
    technologies: row.technologies ?? [],
    helpedWith: row.helped_with ?? [],
    rating: row.rating,
    communicationRating: row.communication_rating,
    qualityRating: row.quality_rating,
    speedRating: row.speed_rating,
    testimonial: row.testimonial,
    outcome: row.outcome ?? undefined,
    impactMetric: row.impact_metric ?? undefined,
    favoritePart: row.favorite_part ?? undefined,
    improvement: row.improvement ?? undefined,
    wouldRecommend: row.would_recommend,
    workAgain: row.work_again,
    permissionToPublish: row.permission_to_publish,
    showName: row.show_name,
    showCompany: row.show_company,
    showWebsite: row.show_website,
    approved: row.approved,
    featured: row.featured,
    createdAt: new Date(row.created_at),
  };
}

function toSupabase(input: FeedbackInput) {
  return {
    client_name: input.clientName,
    company: input.company || null,
    role: input.role || null,
    email: input.email,
    website: input.website || null,
    industry: input.industry || null,
    project_title: input.projectTitle,
    service: input.service,
    project_duration: input.projectDuration || null,
    technologies: input.technologies,
    helped_with: input.helpedWith,
    rating: input.rating,
    communication_rating: input.communicationRating,
    quality_rating: input.qualityRating,
    speed_rating: input.speedRating,
    testimonial: input.testimonial,
    outcome: input.outcome || null,
    impact_metric: input.impactMetric || null,
    favorite_part: input.favoritePart || null,
    improvement: input.improvement || null,
    would_recommend: input.wouldRecommend,
    work_again: input.workAgain,
    permission_to_publish: input.permissionToPublish,
    show_name: input.showName,
    show_company: input.showCompany,
    show_website: input.showWebsite,
    approved: false,
    featured: false,
  };
}

async function getSupabaseFeedback(limit?: number) {
  let query = getSupabase()
    .from("feedback")
    .select("*")
    .order("featured", { ascending: false })
    .order("created_at", { ascending: false });
  if (limit !== undefined) query = query.limit(limit);
  const { data, error } = await query;
  if (error) throw error;
  return (data as SupabaseFeedbackRow[]).map(fromSupabase);
}

export async function getApprovedFeedback(limit = 12): Promise<Feedback[]> {
  if (storage() === "supabase") {
    const { data, error } = await getSupabase()
      .from("feedback")
      .select("*")
      .eq("approved", true)
      .eq("permission_to_publish", true)
      .order("featured", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(limit);
    if (error) throw error;
    return (data as SupabaseFeedbackRow[]).map(fromSupabase);
  }

  const db = await getDb();
  const docs = await db.collection("feedback")
    .find({ approved: true, permissionToPublish: true })
    .sort({ featured: -1, createdAt: -1 }).limit(limit).toArray();
  return docs.map((doc) => ({ ...doc, _id: doc._id.toString() })) as unknown as Feedback[];
}

export async function getApprovedFeedbackById(id: string): Promise<Feedback | null> {
  if (storage() === "supabase") {
    const { data, error } = await getSupabase()
      .from("feedback")
      .select("*")
      .eq("id", id)
      .eq("approved", true)
      .eq("permission_to_publish", true)
      .maybeSingle();
    if (error) throw error;
    return data ? fromSupabase(data as SupabaseFeedbackRow) : null;
  }

  if (!ObjectId.isValid(id)) return null;
  const db = await getDb();
  const doc = await db.collection("feedback").findOne({
    _id: new ObjectId(id), approved: true, permissionToPublish: true,
  });
  return doc ? ({ ...doc, _id: doc._id.toString() } as unknown as Feedback) : null;
}

export async function getAllFeedback(): Promise<Feedback[]> {
  if (storage() === "supabase") return getSupabaseFeedback();

  const db = await getDb();
  const docs = await db.collection("feedback").find({}).sort({ createdAt: -1 }).toArray();
  return docs.map((doc) => ({ ...doc, _id: doc._id.toString() })) as unknown as Feedback[];
}

export async function setApproval(id: string, approved: boolean) {
  if (storage() === "supabase") {
    const { error } = await getSupabase().from("feedback").update({ approved }).eq("id", id);
    if (error) throw error;
    return;
  }

  if (!ObjectId.isValid(id)) return;
  const db = await getDb();
  await db.collection("feedback").updateOne({ _id: new ObjectId(id) }, { $set: { approved } });
}

export async function setFeatured(id: string, featured: boolean) {
  if (storage() === "supabase") {
    const { error } = await getSupabase().from("feedback").update({ featured }).eq("id", id);
    if (error) throw error;
    return;
  }

  if (!ObjectId.isValid(id)) return;
  const db = await getDb();
  await db.collection("feedback").updateOne({ _id: new ObjectId(id) }, { $set: { featured } });
}

export async function insertFeedback(input: FeedbackInput) {
  if (storage() === "supabase") {
    const { error } = await getSupabase().from("feedback").insert(toSupabase(input));
    if (error) throw error;
    return;
  }

  const db = await getDb();
  await db.collection("feedback").insertOne({ ...input, approved: false, featured: false, createdAt: new Date() });
}
