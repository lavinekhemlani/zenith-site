import type { ComponentType } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import V2Home from "./v2/pages/Home";
import { HomeVariant, HomeVariantsIndex, PromotedHome } from "./v2/pages/homes";
import CommunityPage from "./v2/pages/CommunityPage";
import PillarPage, { ServicePillarRedirect, OldPillarRedirect } from "./v2/pages/PillarPage";
import V2ServicePage from "./v2/pages/ServicePage";
import IndustriesIndex from "./v2/pages/IndustriesIndex";
import V2IndustryPage from "./v2/pages/IndustryPage";
import ThesisPage from "./v2/pages/ThesisPage";
import { THESES, OLD_THESIS_PATHS } from "./v2/data/theses";
import WorkIndex from "./v2/pages/WorkIndex";
import WorkDetail from "./v2/pages/WorkDetail";
import InsightsIndex from "./v2/pages/InsightsIndex";
import InsightDetail from "./v2/pages/InsightDetail";
import GlossaryIndex from "./v2/pages/GlossaryIndex";
import GlossaryTermPage from "./v2/pages/GlossaryTermPage";
import V2Team from "./v2/pages/firm/Team";
import V2Offices from "./v2/pages/firm/Offices";
import V2Careers from "./v2/pages/firm/Careers";
import V2Contact from "./v2/pages/Contact";
import V2Pricing from "./v2/pages/Pricing";
import { LegalDisclaimer, Privacy, Terms } from "./v2/pages/legal/LegalPage";
import NotFound from "./pages/NotFound";
import { ScrollToTop } from "./components/ScrollToTop";

/** Tool pages: every file in src/v2/pages/tools exports TOOL_PATH and a default page. */
const TOOL_PAGES = Object.values(
  import.meta.glob<{ TOOL_PATH: string | null; default: ComponentType | null }>("./v2/pages/tools/*.tsx", { eager: true }),
  // A tool held back by the release schedule is built as an empty module (scripts/release.mjs): no route.
).filter((m): m is { TOOL_PATH: string; default: ComponentType } => Boolean(m.TOOL_PATH && m.default));

/** Old /v2/... URLs now live at the root — redirect them permanently. */
const V2PrefixRedirect = () => {
  const { pathname, search } = useLocation();
  const stripped = pathname.replace(/^\/v2/, "") || "/";
  return <Navigate to={`${stripped}${search}`} replace />;
};

/** Pages that still live on the legacy chrome under /v1. */
const LegacyRedirect = () => {
  const { pathname, search } = useLocation();
  if (typeof window !== "undefined") {
    window.location.replace(`/v1${pathname}${search}`);
  }
  return null;
};

const AppRoutes = () => (
  <>
    <ScrollToTop />
    <Routes>
      <Route path="/" element={<PromotedHome />} />
      <Route path="/home" element={<HomeVariantsIndex />} />
      <Route path="/home/:id" element={<HomeVariant />} />
      <Route path="/legacy-home" element={<V2Home />} />

      <Route path="/investment-banking" element={<PillarPage pillar="investment-banking" />} />
      <Route path="/investment-banking/:slug" element={<V2ServicePage pillar="investment-banking" />} />
      <Route path="/office-of-the-cfo" element={<PillarPage pillar="office-of-the-cfo" />} />
      <Route path="/office-of-the-cfo/:slug" element={<V2ServicePage pillar="office-of-the-cfo" />} />
      <Route path="/investment-management" element={<PillarPage pillar="investment-management" />} />
      {/* Platform Acquisitions was removed (Lavine, 23 Dec 2026); the old URL goes to the pillar page. */}
      <Route path="/investment-management/platform-acquisitions" element={<Navigate to="/investment-management" replace />} />
      <Route path="/investment-management/:slug" element={<V2ServicePage pillar="investment-management" />} />
      <Route path="/community" element={<CommunityPage />} />
      <Route path="/capital-markets" element={<OldPillarRedirect pillar="investment-banking" />} />
      <Route path="/capital-markets/:slug" element={<OldPillarRedirect pillar="investment-banking" />} />
      <Route path="/advisory" element={<OldPillarRedirect pillar="office-of-the-cfo" />} />
      <Route path="/advisory/:slug" element={<OldPillarRedirect pillar="office-of-the-cfo" />} />
      <Route path="/capital-raising" element={<OldPillarRedirect pillar="investment-banking" />} />
      <Route path="/consulting" element={<OldPillarRedirect pillar="office-of-the-cfo" />} />
      <Route path="/services/:slug" element={<ServicePillarRedirect />} />

      <Route path="/industries" element={<IndustriesIndex />} />
      <Route path="/industries/:slug" element={<V2IndustryPage />} />

      {/* Shreyas 26 Dec 2026: the four credit pages sit under their pillar. Static paths outrank /:slug.
          Old /thesis/... links redirect (static redirect pages are written by scripts/pages.mjs). */}
      {THESES.map((t) => (
        <Route key={t.id} path={t.path} element={<ThesisPage id={t.id} />} />
      ))}
      {OLD_THESIS_PATHS.map(([from, to]) => (
        <Route key={from} path={from} element={<Navigate to={to} replace />} />
      ))}
      <Route path="/thesis" element={<Navigate to="/" replace />} />

      <Route path="/work" element={<WorkIndex />} />
      <Route path="/work/:slug" element={<WorkDetail />} />

      <Route path="/insights" element={<InsightsIndex />} />
      <Route path="/insights/:slug" element={<InsightDetail />} />

      <Route path="/glossary" element={<GlossaryIndex />} />
      <Route path="/glossary/:slug" element={<GlossaryTermPage />} />

      <Route path="/firm/team" element={<V2Team />} />
      <Route path="/firm/offices" element={<V2Offices />} />
      <Route path="/firm/careers" element={<V2Careers />} />
      <Route path="/contact" element={<V2Contact />} />
      <Route path="/pricing" element={<V2Pricing />} />
      <Route path="/legal" element={<LegalDisclaimer />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      {TOOL_PAGES.map(({ TOOL_PATH, default: ToolPage }) => (
        <Route key={TOOL_PATH} path={TOOL_PATH} element={<ToolPage />} />
      ))}

      {/* Resources + admin still run on the legacy chrome */}
      <Route path="/blog" element={<LegacyRedirect />} />
      <Route path="/blog/*" element={<LegacyRedirect />} />

      {/* Legacy prefix */}
      <Route path="/v2" element={<Navigate to="/" replace />} />
      <Route path="/v2/*" element={<V2PrefixRedirect />} />

      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </>
);

export default AppRoutes;
