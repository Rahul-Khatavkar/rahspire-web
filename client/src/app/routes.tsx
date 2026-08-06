import { createBrowserRouter } from "react-router-dom";
import { RootLayout } from "@app/layouts/RootLayout";
import { ConstrainedLayout } from "@app/layouts/ConstrainedLayout";
import { ROUTES } from "@constants/routes";
import {
  HomePage,
  AboutPage,
  PrivacyPolicyPage,
  TermsPage,
  ContactPage,
  NotFoundPage,
  CaptionGeneratorPage,
  HookGeneratorPage,
  YouTubeTitleGeneratorPage,
  ThumbnailTitleGeneratorPage,
  YouTubeDescriptionGeneratorPage,
} from "@pages/index";

/**
 * Application router.
 *
 * Per the Technical Architecture Specification (Section 5 — Routing
 * Strategy): a flat structure, one route per tool, all nested under the
 * single RootLayout shell. Every tool route maps to the same underlying
 * pattern (ToolPageShell via its page) and differs only in which page
 * component — i.e. which tool configuration — is rendered.
 *
 * RootLayout's children are now split into two groups by width, not by
 * path — no route path changed:
 *   - The landing page (`index: true`) renders directly under
 *     RootLayout and manages its own full-width layout.
 *   - The five generator routes and the 404 route are nested under a
 *     second, pathless layout route (`ConstrainedLayout`), which is
 *     what actually applies the `max-w-3xl` content width they need.
 *     A pathless layout route adds a shared wrapper without adding or
 *     renaming any URL segment.
 *
 * This file is the ONLY place route paths are wired to page components.
 */

export const router = createBrowserRouter([
  {
    path: ROUTES.home,
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: ROUTES.about.slice(1), element: <AboutPage /> },
      { path: ROUTES.privacy.slice(1), element: <PrivacyPolicyPage /> },
      { path: ROUTES.terms.slice(1), element: <TermsPage /> },
      { path: ROUTES.contact.slice(1), element: <ContactPage /> },
      {
        element: <ConstrainedLayout />,
        children: [
          { path: ROUTES.captionGenerator.slice(1), element: <CaptionGeneratorPage /> },
          { path: ROUTES.hookGenerator.slice(1), element: <HookGeneratorPage /> },
          {
            path: ROUTES.youtubeTitleGenerator.slice(1),
            element: <YouTubeTitleGeneratorPage />,
          },
          {
            path: ROUTES.thumbnailTitleGenerator.slice(1),
            element: <ThumbnailTitleGeneratorPage />,
          },
          {
            path: ROUTES.youtubeDescriptionGenerator.slice(1),
            element: <YouTubeDescriptionGeneratorPage />,
          },
          { path: ROUTES.notFound, element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);
