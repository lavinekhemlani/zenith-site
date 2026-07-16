import { BrowserRouter } from "react-router-dom";
import { QueryClient } from "@tanstack/react-query";
import AppProviders from "./AppProviders";
import AppRoutes from "./AppRoutes";

const App = ({ queryClient }: { queryClient?: QueryClient }) => (
  <AppProviders queryClient={queryClient}>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </AppProviders>
);

export default App;
