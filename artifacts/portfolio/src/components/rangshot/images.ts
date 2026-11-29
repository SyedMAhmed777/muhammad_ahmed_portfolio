/* Remote imagery for the Rangshot concept page.
   Unsplash photo URLs (hotlink-friendly per Unsplash guidelines), pravatar faces
   for fictional testimonial authors, and Simple Icons CDN marks for the real
   tools a concept product would integrate with. */

import { createElement } from "react";

const u = (id: string, w = 640) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

export const IMG = {
  hunza: u("photo-1506905925346-21bda4d32df4"),
  swat: u("photo-1470071459604-3b5ec3a7fe05"),
  skardu: u("photo-1501785888041-af3ef285b470"),
  peaks: u("photo-1464822759023-fed622ff2c3b"),
  valley: u("photo-1441974231531-c6227db76b6e"),
  ridge: u("photo-1519681393784-d120267933ba"),
  forest: u("photo-1447752875215-b2761acb3c5d"),
  lake: u("photo-1476514525535-07fb3b4ae5f1"),
  coast: u("photo-1507525428034-b723cf961d3e"),
  desert: u("photo-1547234935-80c7145ec969"),
  desk: u("photo-1499951360447-b19be8fe80f5"),
  deskWide: u("photo-1499951360447-b19be8fe80f5", 1600),
  studio: u("photo-1522542550221-31fd19575a2d"),
};

export const avatar = (n: number) => `https://i.pravatar.cc/72?img=${n}`;

const si = (slug: string, color = "181511") =>
  `https://cdn.simpleicons.org/${slug}/${color}`;

export const TOOL_ICONS: Record<string, string> = {
  Zapier: si("zapier", "FF4A00"),
  Make: si("make"),
  n8n: si("n8n", "EA4B71"),
  Webhooks: si("webhook"),
  "Dynamic URLs": si("linkdot"),
  "REST API": si("openapiinitiative"),
  "Signed URLs": si("keycdn"),
  SDKs: si("npm"),
  "Rangshot CLI": si("gnubash"),
  Instagram: si("instagram", "E4405F"),
  LinkedIn: si("linkedin", "0A66C2"),
  X: si("x"),
  TikTok: si("tiktok"),
  YouTube: si("youtube", "FF0000"),
  Pinterest: si("pinterest", "BD081C"),
  Schedule: si("googlecalendar", "4285F4"),
  "Google Sheets": si("googlesheets", "34A853"),
  Airtable: si("airtable", "18BFFF"),
  Notion: si("notion"),
  Shopify: si("shopify", "95BF47"),
  Slack: si("slack", "4A154B"),
  Drive: si("googledrive", "4285F4"),
  Pipedream: si("pipedream"),
  Claude: si("anthropic", "D97757"),
  ChatGPT: si("openai"),
  Cursor: si("cursor"),
  Copilot: si("githubcopilot", "8957E5"),
  Codex: si("openai"),
  "VS Code": si("visualstudiocode", "007ACC"),
  "Agent skill": si("modelcontextprotocol"),
};

export function ToolIcon({ name, className = "w-3.5 h-3.5" }: { name: string; className?: string }) {
  const src = TOOL_ICONS[name];
  if (!src) return null;
  return createElement("img", { src, alt: "", "aria-hidden": true, className });
}
