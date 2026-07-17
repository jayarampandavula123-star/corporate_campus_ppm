import { BrowserRouter, Routes, Route } from "react-router-dom";

import PPMForm from "./pages/PPMForm";
import Success from "./pages/Success";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default Form */}
        <Route path="/" element={<PPMForm />} />

        {/* QR Code Route */}
        <Route
          path="/ppm/:deviceCode"
          element={<PPMForm />}
        />

        {/* Success Page */}
        <Route
          path="/success"
          element={<Success />}
        />

        {/* Admin Login */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        {/* Protected Admin Dashboard */}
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
