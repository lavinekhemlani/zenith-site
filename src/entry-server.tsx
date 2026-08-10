import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { QueryClient } from "@tanstack/react-query";
import AppProviders from "./AppProviders";
import AppRoutes from "./AppRoutes";
import V1Routes from "./V1Routes";

export interface RenderResult {
  appHtml: string;
  head: string;
  ssrData: { slug: string; post: unknown } | null;
}

export function render(url: string, opts?: { blogPost?: { slug?: string } | null }): RenderResult {
  const helmetContext: { helmet?: Record<string, { toString(): string }> } = {};

  // A fresh client per render — prevents data leaking between prerendered pages.
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  let ssrData: { slug: string; post: unknown } | null = null;
  const bp = opts?.blogPost;
  if (bp && bp.slug) {
    // Seed the exact query BlogPost.tsx reads, so the article renders during SSR.
    queryClient.setQueryData(["blog-post", bp.slug], bp);
    ssrData = { slug: bp.slug, post: bp };
  }

  const isV1 = url === "/v1" || url.startsWith("/v1/");

  const appHtml = renderToString(
    <AppProviders helmetContext={helmetContext} queryClient={queryClient}>
      <StaticRouter location={url} basename={isV1 ? "/v1" : undefined}>
        {isV1 ? <V1Routes /> : <AppRoutes />}
      </StaticRouter>
    </AppProviders>
  );

  const helmet = helmetContext.helmet;
  const head = helmet
    ? [helmet.title, helmet.meta, helmet.link, helmet.script]
        .map((part) => (part ? part.toString() : ""))
        .filter(Boolean)
        .join("\n    ")
    : "";

  return { appHtml, head, ssrData };
}
