import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navigation = [
  { name: "About us", href: "/about" },
  {
    name: "Industries",
    href: "/industry",
    children: [
      { name: "Industries Overview", href: "/industry" },
      { name: "Life Sciences", href: "/life-sciences" },
      { name: "Healthcare", href: "/healthcare" },
      { name: "Industrials", href: "/industrials" },
      { name: "Infrastructure", href: "/infrastructure" },
      { name: "Consumer & Retail", href: "/consumer" },
      { name: "Fintech", href: "/fintech" },
      { name: "Deep Tech", href: "/deep-tech" },
      { name: "EPP", href: "/energy-power-products" },
      { name: "Financial Institutes", href: "/financial-institutes" },
      { name: "Construction, Projects & Assets", href: "/construction-projects-assets" },
    ],
  },
  {
    name: "Transaction Advisory",
    href: "/transaction-advisory",
    children: [
      { name: "Services", href: "/services" },
      { name: "Transaction Advisory Overview", href: "/transaction-advisory" },
      { name: "Debt", href: "/debt" },
      { name: "Growth Stage Equity", href: "/growth-stage-equity" },
      { name: "M&A", href: "/ma-advisory" },
      { name: "Pre-IPO", href: "/pre-ipo" },
    ],
  },
  
  { name: "Pricing", href: "/pricing" },
  { name: "Blog", href: "/blog" },
  { name: "Contact us", href: "/contact" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <nav className="container-wide flex items-center justify-between py-4">
        <Link to="/" className="font-serif text-2xl font-medium tracking-tight">
          Zenith
        </Link>

        {/* Desktop navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navigation.map((item) => {
            if (item.children) {
              const parentActive = isActive(location.pathname, item.href);
              return (
                <DropdownMenu key={item.name}>
                  <DropdownMenuTrigger className="flex items-center gap-1 body-sm outline-none transition-colors hover:text-foreground data-[state=open]:text-foreground">
                    <span className={parentActive ? "text-foreground" : "text-muted-foreground"}>
                      {item.name}
                    </span>
                    <ChevronDown className="h-3.5 w-3.5" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="min-w-[200px]">
                    {item.children.map((child) => (
                      <DropdownMenuItem key={child.name} asChild>
                        <Link
                          to={child.href}
                          className={isActive(location.pathname, child.href) ? "text-foreground" : "text-muted-foreground"}
                        >
                          {child.name}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              );
            }
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`body-sm transition-colors hover:text-foreground ${
                  location.pathname === item.href
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        <div className="hidden lg:block">
          <Button variant="zenith" size="default" asChild>
            <Link to="/contact">
              Book a Consultation
              <span className="ml-1">›</span>
            </Link>
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background border-b border-border"
          >
            <div className="container-wide py-6 flex flex-col gap-4">
              {navigation.map((item) => {
                if (item.children) {
                  return (
                    <div key={item.name} className="flex flex-col gap-2">
                      <Link
                        to={item.href}
                        className={`body-md py-2 transition-colors hover:text-foreground ${
                          isActive(location.pathname, item.href)
                            ? "text-foreground"
                            : "text-muted-foreground"
                        }`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                      <div className="flex flex-col gap-2 pl-4 border-l border-border">
                        {item.children.map((child) => (
                          <Link
                            key={child.name}
                            to={child.href}
                            className={`body-sm py-1 transition-colors hover:text-foreground ${
                              isActive(location.pathname, child.href)
                                ? "text-foreground"
                                : "text-muted-foreground"
                            }`}
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                }
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="body-md py-2 text-muted-foreground hover:text-foreground transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                );
              })}
              <Button variant="zenith" className="mt-4" asChild>
                <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
                  Book a Consultation ›
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}