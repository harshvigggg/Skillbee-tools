import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProfileEvaluator from "./pages/ProfileEvaluator";
import SalaryCalculator from "./pages/SalaryCalculator";
import VisaChecker from "./pages/VisaChecker";
import TimelinePredictor from "./pages/TimelinePredictor";
import FomoDashboard from "./pages/FomoDashboard";
import EmiChecker from "./pages/EmiChecker";


function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/evaluate" element={<ProfileEvaluator />} />
        <Route path="/" element={<div className="p-10 text-4xl">Home Page</div>} />
        <Route path="/salary" element={<SalaryCalculator />} />
        <Route path="/visa" element={<VisaChecker />} />
        <Route path="/timeline" element={<TimelinePredictor />} />
        <Route path="/fomo" element={<FomoDashboard />} />
        <Route path="/emi" element={<EmiChecker />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
