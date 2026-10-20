import "./index.css";
import "./input.css";
import "./output.css";
import { AppRoutes } from "./app/Routing/Routes.jsx";
import AppProviders from "./app/providers/AppProviders.jsx";
import ErrorBoundary from "./app/providers/ErrorBoundary.jsx";

function App() {
  return (
    <ErrorBoundary>
      <AppProviders>
        <AppRoutes />
      </AppProviders>
    </ErrorBoundary>
  );
}

export default App;
