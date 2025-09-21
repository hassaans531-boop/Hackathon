import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DashboardDonor from "./pages/DashboardDonor";
import DashboardNGO from "./pages/DashboardNGO";
import Home from "./pages/Home";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar /> {/* always visible */}
        <Routes>
          {/* Login & Register */}
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* After login: Dashboards */}
          <Route path="/dashboard/donor" element={<DashboardDonor />} />
          <Route path="/dashboard/ngo" element={<DashboardNGO />} />

          {/* Homepage */}
          <Route path="/home" element={<Home />} />

          {/* Catch-all → redirect to login */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
