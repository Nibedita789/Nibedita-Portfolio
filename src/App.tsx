import React from "react";
import { AppRoutes } from "./routes/AppRoutes";
import { AppToaster } from "./components/common/AppToaster";

export const App: React.FC = () => (
  <>
    <AppRoutes />
    <AppToaster position="top-right" />
  </>
);
export default App;
