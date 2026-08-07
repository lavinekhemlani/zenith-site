import { Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Pricing from "./pages/Pricing";
import Industry from "./pages/Industry";
import IndustryOverviewDraft from "./pages/IndustryOverviewDraft";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Admin from "./pages/Admin";
import Investors from "./pages/Investors";
import Scale from "./pages/Scale";
import ExitReady from "./pages/ExitReady";
import CapitalReady from "./pages/CapitalReady";
import FinanceAcademy from "./pages/FinanceAcademy";
import FinancialIntelligence from "./pages/FinancialIntelligence";
import MATransactionAdvisory from "./pages/MATransactionAdvisory";
import Capital from "./pages/Capital";
import LifeSciences from "./pages/LifeSciences";
import TransactionAdvisory from "./pages/TransactionAdvisory";
import DebtAdvisory from "./pages/DebtAdvisory";
import GrowthStageEquity from "./pages/GrowthStageEquity";
import MAAdvisory from "./pages/MAAdvisory";
import PreIPOReadiness from "./pages/PreIPOReadiness";
import Healthcare from "./pages/Healthcare";
import Industrials from "./pages/Industrials";
import Infrastructure from "./pages/Infrastructure";
import Consumer from "./pages/Consumer";
import Fintech from "./pages/Fintech";
import DeepTech from "./pages/DeepTech";
import EPP from "./pages/EPP";
import FinancialInstitutes from "./pages/FinancialInstitutes";
import ConstructionProjectsAssets from "./pages/ConstructionProjectsAssets";
import FAQ from "./pages/FAQ";
import Commercialisation from "./pages/Commercialisation";
import TransactionReadinessScore from "./pages/TransactionReadinessScore";
import ProgrammaticPage from "./pages/ProgrammaticPage";
import { programmaticPages } from "./data/programmatic-pages";
import V2Home from "./v2/pages/Home";
import { HomeVariant, HomeVariantsIndex, PromotedHome } from "./v2/pages/homes";


import NotFound from "./pages/NotFound";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/about" element={<About />} />
    <Route path="/services" element={<Services />} />
    <Route path="/services/:serviceId" element={<ServiceDetail />} />
    <Route path="/pricing" element={<Pricing />} />
    <Route path="/industry" element={<Industry />} />
    <Route path="/industries-overview-draft" element={<IndustryOverviewDraft />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/faq" element={<FAQ />} />
    <Route path="/commercialisation" element={<Commercialisation />} />
    <Route path="/transaction-readiness-score" element={<TransactionReadinessScore />} />
    <Route path="/blog" element={<Blog />} />
    <Route path="/blog/:slug" element={<BlogPost />} />
    <Route path="/investors" element={<Investors />} />
    <Route path="/scale" element={<Scale />} />
    <Route path="/exit-ready" element={<ExitReady />} />
    <Route path="/capital-ready" element={<CapitalReady />} />
    <Route path="/finance-academy" element={<FinanceAcademy />} />
    <Route path="/financial-intelligence" element={<FinancialIntelligence />} />
    <Route path="/ma-transaction-advisory" element={<MATransactionAdvisory />} />
    <Route path="/admin" element={<Admin />} />
    <Route path="/capital" element={<Capital />} />
    <Route path="/industry/life-sciences" element={<Navigate to="/life-sciences" replace />} />
    <Route path="/life-sciences" element={<LifeSciences />} />
    <Route path="/transaction-advisory" element={<TransactionAdvisory />} />
    <Route path="/debt" element={<DebtAdvisory />} />
    <Route path="/growth-stage-equity" element={<GrowthStageEquity />} />
    <Route path="/ma-advisory" element={<MAAdvisory />} />
    <Route path="/pre-ipo" element={<PreIPOReadiness />} />
    <Route path="/healthcare" element={<Healthcare />} />
    <Route path="/industrials" element={<Industrials />} />
    <Route path="/infrastructure" element={<Infrastructure />} />
    <Route path="/consumer" element={<Consumer />} />
    <Route path="/fintech" element={<Fintech />} />
    <Route path="/deep-tech" element={<DeepTech />} />
    <Route path="/energy-power-products" element={<EPP />} />
    <Route path="/financial-institutes" element={<FinancialInstitutes />} />
    <Route path="/construction-projects-assets" element={<ConstructionProjectsAssets />} />

    {/* Zenith v2 rebuild — lives alongside the live site until switch-over */}
    <Route path="/v2" element={<PromotedHome />} />
    <Route path="/v2/legacy" element={<V2Home />} />
    <Route path="/v2/home" element={<HomeVariantsIndex />} />
    <Route path="/v2/home/:id" element={<HomeVariant />} />


    {/* Programmatic SEO pages: /cfo-for-[industry] + /[city]-transaction-advisory */}
    {programmaticPages.map((page) => (
      <Route key={page.path} path={page.path} element={<ProgrammaticPage page={page} />} />
    ))}



    {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default AppRoutes;
