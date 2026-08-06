/**
 * Route path constants.
 *
 * Per the Technical Architecture Specification (Section 5 — Routing
 * Strategy), Rahspire uses a flat routing structure: one route for the
 * homepage, and one directly linkable route per tool. No nested or
 * hierarchical routes, and no user/session identifiers in any path.
 *
 * This file is the single source of truth for path strings so that no
 * route is ever hand-typed in more than one place.
 */

export const ROUTES = {
  home: "/",
  captionGenerator: "/caption-generator",
  hookGenerator: "/hook-generator",
  youtubeTitleGenerator: "/youtube-title-generator",
  thumbnailTitleGenerator: "/thumbnail-title-generator",
  youtubeDescriptionGenerator: "/youtube-description-generator",
  notFound: "*",
  about: "/about",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
} as const;

export type AppRoutePath = (typeof ROUTES)[keyof typeof ROUTES];
