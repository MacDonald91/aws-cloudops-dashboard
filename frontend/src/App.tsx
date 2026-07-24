import { BrowserRouter, Routes, Route } from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import Infrastructure from "./pages/Infrastructure";
import Monitoring from "./pages/Monitoring";
import Deployments from "./pages/Deployments";
import Logs from "./pages/Logs";
import Security from "./pages/Security";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/infrastructure" element={<Infrastructure />} />
          <Route path="/monitoring" element={<Monitoring />} />
          <Route path="/deployments" element={<Deployments />} />
          <Route path="/logs" element={<Logs />} />
          <Route path="/security" element={<Security />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;