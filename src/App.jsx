import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { App as CapacitorApp } from "@capacitor/app";

import Home from "./pages/Home";
import ScanQR from "./pages/ScanQR";
import PPMForm from "./pages/PPMForm";
import Success from "./pages/Success";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";

import ProtectedRoute from "./components/ProtectedRoute";

function BackButtonHandler() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const listener = CapacitorApp.addListener("backButton", () => {
      // If user is on Home page, exit the app
      if (location.pathname === "/") {
        CapacitorApp.exitApp();
      } else {
        // Otherwise go back
        navigate(-1);
      }
    });

    return () => {
      listener.then((l) => l.remove());
    };
  }, [navigate, location]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <BackButtonHandler />

      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* QR Scanner */}
        <Route path="/scan" element={<ScanQR />} />

        {/* PPM Form */}
        <Route path="/ppm/:deviceCode" element={<PPMForm />} />

        {/* Success */}
        <Route path="/success" element={<Success />} />

        {/* Admin Login */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Admin Dashboard */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
