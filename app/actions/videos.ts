"use server";

import { revalidatePath } from "next/cache";
import { createVideo, deleteVideo } from "@/lib/videos-store";
import { VideoPlatform } from "@/lib/types";

export interface VideoFormState {
  status: "idle" | "success" | "error";
  message?: string;
}

function detectPlatform(url: string): VideoPlatform | null {
  if (/instagram\.com/i.test(url)) return "instagram";
  if (/tiktok\.com/i.test(url)) return "tiktok";
  return null;
}

export async function createVideoAction(
  _prevState: VideoFormState,
  formData: FormData
): Promise<VideoFormState> {
  const url = String(formData.get("url") ?? "").trim();
  const caption = String(formData.get("caption") ?? "").trim();

  if (!/^https?:\/\//i.test(url)) {
    return { status: "error", message: "Постни валиден линк (трябва да започва с https://)." };
  }

  const platform = detectPlatform(url);
  if (!platform) {
    return { status: "error", message: "Линкът трябва да е от Instagram или TikTok." };
  }

  const result = await createVideo({ platform, url, caption });
  if (!result.ok) return { status: "error", message: `Грешка: ${result.error}` };

  revalidatePath("/");
  revalidatePath("/admin/videos");
  return { status: "success", message: "Видеото беше добавено." };
}

export async function deleteVideoAction(id: string) {
  const result = await deleteVideo(id);
  if (result.ok) {
    revalidatePath("/");
    revalidatePath("/admin/videos");
  }
  return result;
}
