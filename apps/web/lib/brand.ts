import { buildEnv } from "@cap/env";

/**
 * Product branding, driven by environment variables so self-hosters can
 * rename the app without touching code. Safe to import from both Server and
 * Client Components (this module has no "use client" directive).
 *
 *   NEXT_PUBLIC_APP_NAME      — product name (defaults to "Recorder")
 *   NEXT_PUBLIC_APP_LOGO_URL  — full URL to a logo image; when set it replaces
 *                               the built-in icon + wordmark
 */
export const APP_NAME = buildEnv.NEXT_PUBLIC_APP_NAME?.trim() || "Recorder";
export const APP_LOGO_URL = buildEnv.NEXT_PUBLIC_APP_LOGO_URL?.trim() || "";
