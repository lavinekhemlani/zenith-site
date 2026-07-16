import { ReactNode } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";

const defaultClient = new QueryClient();

// helmetContext is passed during SSR prerender to collect <head> tags.
// queryClient is passed (seeded) during SSR / hydration so blog post data is
// present on first render — putting full article HTML into the static output.
const AppProviders = ({
  children,
  helmetContext,
  queryClient,
}: {
  children: ReactNode;
  helmetContext?: object;
  queryClient?: QueryClient;
}) => (
  <HelmetProvider context={helmetContext}>
    <QueryClientProvider client={queryClient ?? defaultClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        {children}
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default AppProviders;
