import { createBrowserRouter } from "react-router";
import { lazy, createElement, type ComponentType } from "react";
import { Layout } from "./components/Layout";

// Retry a failed chunk download (flaky networks, crawlers, a deploy swapping
// hashes) before giving up. One failed request must never blank the page.
function lazyRetry<T extends ComponentType<any>>(load: () => Promise<{ default: T }>) {
  return lazy(async () => {
    let err: unknown;
    for (let i = 0; i < 3; i++) {
      try { return await load(); } catch (e) { err = e; await new Promise((r) => setTimeout(r, 400 * (i + 1))); }
    }
    throw err;
  });
}

// Shown if a route still fails to load. On the page the visitor (or Googlebot)
// first landed on we put the prerendered HTML back, so the content stays
// readable and indexable. After client-side navigation, a full page load
// fetches the prerendered page from the server instead.
function RouteError() {
  const saved = (window as any).__CP_PRERENDER__ as { path: string; html: string } | undefined;
  if (saved && saved.path === window.location.pathname) {
    return createElement("div", { dangerouslySetInnerHTML: { __html: saved.html.replace('class="pr"', 'class="pr-restored"') } });
  }
  try {
    const key = "cp_reload_" + window.location.pathname;
    if (!sessionStorage.getItem(key)) { sessionStorage.setItem(key, "1"); window.location.reload(); return null; }
  } catch { /* storage blocked: fall through */ }
  return createElement("div", { style: { padding: "3rem 1rem", textAlign: "center", fontFamily: "system-ui, sans-serif" } },
    createElement("p", null, "This page didn't load properly. "),
    createElement("a", { href: window.location.href }, "Reload the page"));
}

// Lazy-load every page component so a compile/runtime error in one route
// does NOT cascade and prevent App.tsx from loading at all.
const HomePage                  = lazyRetry(() => import("./components/HomePage").then(m => ({ default: m.HomePage })));
const BlogPost                  = lazyRetry(() => import("./components/BlogPost").then(m => ({ default: m.BlogPost })));
const CategoriesPage            = lazyRetry(() => import("./components/CategoriesPage").then(m => ({ default: m.CategoriesPage })));
const CategoryPage              = lazyRetry(() => import("./components/CategoryPage").then(m => ({ default: m.CategoryPage })));
const SearchPage                = lazyRetry(() => import("./components/SearchPage").then(m => ({ default: m.SearchPage })));
const SitemapPage               = lazyRetry(() => import("./components/SitemapPage").then(m => ({ default: m.SitemapPage })));
const NotFound                  = lazyRetry(() => import("./components/NotFound").then(m => ({ default: m.NotFound })));
const CostumeBuilderPage        = lazyRetry(() => import("./components/CostumeBuilder").then(m => ({ default: m.CostumeBuilderPage })));
const AboutPage                 = lazyRetry(() => import("./components/AboutPage").then(m => ({ default: m.AboutPage })));
const TermsPage                 = lazyRetry(() => import("./components/TermsPage").then(m => ({ default: m.TermsPage })));
const PaginationRedirect        = lazyRetry(() => import("./components/PaginationRedirect").then(m => ({ default: m.PaginationRedirect })));
const HalloweenCostumeGeneratorPage = lazyRetry(() => import("./components/generators/HalloweenCostumeGeneratorPage").then(m => ({ default: m.HalloweenCostumeGeneratorPage })));
const AICostumeGeneratorPage        = lazyRetry(() => import("./components/generators/AICostumeGeneratorPage").then(m => ({ default: m.AICostumeGeneratorPage })));
const RandomCostumeGeneratorPage    = lazyRetry(() => import("./components/generators/RandomCostumeGeneratorPage").then(m => ({ default: m.RandomCostumeGeneratorPage })));
const SuperheroCostumeGeneratorPage = lazyRetry(() => import("./components/generators/SuperheroCostumeGeneratorPage").then(m => ({ default: m.SuperheroCostumeGeneratorPage })));
const CostumeGeneratorPage          = lazyRetry(() => import("./components/generators/CostumeGeneratorPage").then(m => ({ default: m.CostumeGeneratorPage })));
const SpiritHalloweenGeneratorPage  = lazyRetry(() => import("./components/generators/SpiritHalloweenGeneratorPage").then(m => ({ default: m.SpiritHalloweenGeneratorPage })));

// NOTE: /sitemap.xml, /robots.txt, /llms.txt etc. are NOT listed here.
// In production they are served as static files from /public/ by Cloudflare Pages,
// or proxied to the Supabase edge function by the Cloudflare Worker.

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    ErrorBoundary: RouteError,
    children: [
      { index: true,                                Component: HomePage },
      { path: "categories",                         Component: CategoriesPage },
      { path: "category/:name",                     Component: CategoryPage },
      { path: "category/:name/page/:page",          Component: CategoryPage },
      { path: "search",                             Component: SearchPage },
      { path: "sitemap",                            Component: SitemapPage },
      { path: "build",                              Component: CostumeBuilderPage },
      { path: "about-us",                           Component: AboutPage },
      { path: "terms-of-use",                       Component: TermsPage },
      { path: "page/:page",                         Component: PaginationRedirect },
      // ── Generator pages (before :slug catch-all) ──
      { path: "halloween-costume-generator",        Component: HalloweenCostumeGeneratorPage },
      { path: "ai-costume-generator",               Component: AICostumeGeneratorPage },
      { path: "random-costume-generator",           Component: RandomCostumeGeneratorPage },
      { path: "superhero-costume-generator",        Component: SuperheroCostumeGeneratorPage },
      { path: "costume-generator",                  Component: CostumeGeneratorPage },
      { path: "spirit-halloween-costume-generator", Component: SpiritHalloweenGeneratorPage },
      // ── Blog post catch-all (must be last specific path) ──
      { path: ":slug",                              Component: BlogPost },
      { path: "*",                                  Component: NotFound },
    ],
  },
]);
