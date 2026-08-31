"use server";
import { revalidatePath } from "next/cache";
import { setApproval } from "@/lib/feedback";

function allowed(formData: FormData){return String(formData.get("adminKey")||"") === process.env.ADMIN_KEY}
export async function approveAction(formData:FormData){if(!allowed(formData)) return; await setApproval(String(formData.get("id")),String(formData.get("value"))==="true");revalidatePath("/admin");}
