import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import AppProviders from "./AppProviders";
import AppRoutes from "./AppRoutes";

export interface RenderResult {
  appHtml: string;
  head: string;
}

export function render(url: string): RenderResult {
  const helmetContext: { helmet?: Record<string, { toString(): string }> } = {};

  const appHtml = renderToString(
    <AppProviders helmetContext={helmetContext}>
      <StaticRouter location={url}>
        <AppRoutes />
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

  return { appHtml, head };
}
