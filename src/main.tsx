import { createRoot, hydrateRoot } from "react-dom/client";
import { QueryClient } from "@tanstack/react-query";
import App from "./App.tsx";
import "./index.css";
import { captureAttribution } from "./lib/attribution";

captureAttribution();

// Seed the query cache from SSR-injected blog data so the client's first render
// matches the prerendered HTML (no hydration mismatch), keeping full article
// text in the served HTML for crawlers.
const queryClient = new QueryClient();
const ssr = (window as unknown as { __ZEN_BLOG__?: { slug: string; post: unknown } }).__ZEN_BLOG__;
if (ssr?.slug && ssr?.post) {
  queryClient.setQueryData(["blog-post", ssr.slug], ssr.post);
}

const container = document.getElementById("root")!;

if (container.hasChildNodes()) {
  hydrateRoot(container, <App queryClient={queryClient} />);
} else {
  createRoot(container).render(<App queryClient={queryClient} />);
}
