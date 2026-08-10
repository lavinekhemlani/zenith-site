import { BrowserRouter } from "react-router-dom";
import { QueryClient } from "@tanstack/react-query";
import AppProviders from "./AppProviders";
import AppRoutes from "./AppRoutes";
import V1Routes from "./V1Routes";

const App = ({ queryClient }: { queryClient?: QueryClient }) => {
  const isV1 =
    typeof window !== "undefined" &&
    (window.location.pathname === "/v1" || window.location.pathname.startsWith("/v1/"));

  return (
    <AppProviders queryClient={queryClient}>
      <BrowserRouter basename={isV1 ? "/v1" : undefined}>
        {isV1 ? <V1Routes /> : <AppRoutes />}
      </BrowserRouter>
    </AppProviders>
  );
};

export default App;
