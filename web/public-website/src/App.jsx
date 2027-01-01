
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Home from "./pages/Home";
import Services from "./pages/Services";
import CheckEligibility from "./pages/CheckEligibility";
import ServiceDetail from "./pages/ServiceDetail";
import Rebates from "./pages/Rebates";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/services"
          element={<Services />}
        />

        <Route
          path="/check-eligibility"
          element={<CheckEligibility />}
        />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/rebates" element={<Rebates />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
