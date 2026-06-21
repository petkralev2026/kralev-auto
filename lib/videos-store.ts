import "server-only";
import { VideoEmbed, VideoPlatform } from "./types";
import { getSupabaseServerClient, hasSupabaseConfig } from "./supabase/server";
import { getSupabaseAdminClient } from "./supabase/admin";

/**
 * videos-store.ts
 * ------------------------------------------------------------------------
 * Server-only data access layer for the homepage video gallery. These are
 * NOT uploaded video files (self-hosting video is expensive/overkill for a
 * small business site) — each entry is just a public Instagram or TikTok
 * post URL, rendered via that platform's official embed widget. Same
 * dual-mode pattern as reviews-store.ts / vehicles-store.ts.
 * ------------------------------------------------------------------------
 */

let memoryVideos: VideoEmbed[] = [];

export async function getVideos(): Promise<VideoEmbed[]> {
  if (hasSupabaseConfig()) {
    const supabase = getSupabaseServerClient()!;
    const { data, error } = await supabase
      .from("videos")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("[videos-store] getVideos error:", error.message);
      return [];
    }
    return (data ?? []).map(mapRow);
  }

  return [...memoryVideos].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
}

export async function createVideo(input: {
  platform: VideoPlatform;
  url: string;
  caption: string;
}): Promise<{ ok: true } | { ok: false; error: string }> {
  if (hasSupabaseConfig()) {
    const supabase = getSupabaseAdminClient();
    if (!supabase) return { ok: false, error: "Missing SUPABASE_SERVICE_ROLE_KEY" };
    const { error } = await supabase.from("videos").insert({
      platform: input.platform,
      url: input.url,
      caption: input.caption,
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  memoryVideos.unshift({
    id: `vid${Date.now()}`,
    platform: input.platform,
    url: input.url,
    caption: input.caption,
    createdAt: new Date().toISOString(),
  });
  return { ok: true };
}

export async function deleteVideo(id: string): Promise<{ ok: true } | { ok: false; error: string }> {
  if (hasSupabaseConfig()) {
    const supabase = getSupabaseAdminClient();
    if (!supabase) return { ok: false, error: "Missing SUPABASE_SERVICE_ROLE_KEY" };
    const { error } = await supabase.from("videos").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  memoryVideos = memoryVideos.filter((v) => v.id !== id);
  return { ok: true };
}

interface VideoRow {
  id: string;
  platform: VideoPlatform;
  url: string;
  caption: string;
  created_at: string;
}

function mapRow(row: VideoRow): VideoEmbed {
  return {
    id: row.id,
    platform: row.platform,
    url: row.url,
    caption: row.caption,
    createdAt: row.created_at,
  };
}
