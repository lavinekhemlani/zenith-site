import { Link } from "react-router-dom";
import { Wordmark } from "@/components/Wordmark";

const quickLinks = [
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Transaction Advisory", href: "/transaction-advisory" },
  { name: "Credit Advisory", href: "/debt" },
  { name: "Growth Stage Equity", href: "/growth-stage-equity" },
  { name: "M&A Advisory", href: "/ma-advisory" },
  { name: "Pre-IPO Readiness", href: "/pre-ipo" },
  { name: "Industry", href: "/industry" },
  { name: "Pricing", href: "/pricing" },
  { name: "Transaction Readiness Score", href: "/transaction-readiness-score" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact Us", href: "/contact" },
];

const industryLinks = [
  { name: "Life Sciences", href: "/life-sciences" },
  { name: "Healthcare", href: "/healthcare" },
  { name: "Fintech", href: "/fintech" },
  { name: "Deep Tech", href: "/deep-tech" },
  { name: "Industrials", href: "/industrials" },
  { name: "Infrastructure", href: "/infrastructure" },
  { name: "Consumer", href: "/consumer" },
  { name: "Energy & Power Products", href: "/energy-power-products" },
  { name: "Financial Institutions", href: "/financial-institutes" },
  { name: "Construction & Projects", href: "/construction-projects-assets" },
];

const legalLinks = [
  { name: "Terms & Conditions", href: "#" },
  { name: "Privacy Policy", href: "#" },
  { name: "Careers", href: "#" },
];

interface FooterProps {
  description?: string;
}

export function Footer({ description }: FooterProps) {
  return (
    <footer className="bg-zenith-light-gray border-t border-border">
      <div className="container-wide section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" aria-label="Zenith home">
              <Wordmark size={24} />
            </Link>
            <p className="body-md text-muted-foreground mt-4 max-w-md">
              {description || "Zenith Group: strategic finance, capital and transaction advisory for growth-stage companies in the US & globally."}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="body-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="font-sans font-semibold text-sm uppercase tracking-wider mb-4">
              Industries
            </h4>
            <ul className="space-y-3">
              {industryLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="body-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-sans font-semibold text-sm uppercase tracking-wider mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="body-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="body-sm text-muted-foreground">
            Zenith Group © {new Date().getFullYear()}. All Rights Reserved.
          </p>
          <p className="body-sm text-muted-foreground text-center md:text-right">
            Investment opportunities & advisory services offered through Zenith Group or its affiliates.
          </p>
        </div>
      </div>
    </footer>
  );
}
