"use client";

import { useEffect } from "react";
import { VideoEmbed } from "@/lib/types";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

function loadInstagramEmbed() {
  if (window.instgrm) {
    window.instgrm.Embeds.process();
    return;
  }
  if (document.getElementById("instagram-embed-script")) return;
  const script = document.createElement("script");
  script.id = "instagram-embed-script";
  script.src = "https://www.instagram.com/embed.js";
  script.async = true;
  document.body.appendChild(script);
}

function loadTikTokEmbed() {
  // TikTok's embed.js watches the DOM for new .tiktok-embed blockquotes on
  // its own, so once it's loaded once, nothing else needs to be done.
  if (document.getElementById("tiktok-embed-script")) return;
  const script = document.createElement("script");
  script.id = "tiktok-embed-script";
  script.src = "https://www.tiktok.com/embed.js";
  script.async = true;
  document.body.appendChild(script);
}

export function VideoEmbedCard({ video }: { video: VideoEmbed }) {
  useEffect(() => {
    if (video.platform === "instagram") loadInstagramEmbed();
    else loadTikTokEmbed();
  }, [video.platform]);

  return (
    <div className="overflow-hidden rounded-md border border-charcoal-800 bg-charcoal-900">
      {video.platform === "instagram" ? (
        <blockquote
          className="instagram-media"
          data-instgrm-permalink={video.url}
          data-instgrm-version="14"
          style={{ margin: 0, width: "100%", minWidth: "100%" }}
        />
      ) : (
        <blockquote className="tiktok-embed" cite={video.url} style={{ maxWidth: "100%", minWidth: "100%" }}>
          <section />
        </blockquote>
      )}
      {video.caption && <p className="border-t border-charcoal-800 p-3 text-xs text-muted">{video.caption}</p>}
    </div>
  );
}
