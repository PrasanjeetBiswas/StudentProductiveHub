// App.js
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import StudentsDashboard from "./pages/StudentsDasboard";
import ForgotPassword from "./pages/ForgetPassword";
import ResetPassword from "./pages/ResetPassword";

// auth check (adjust logic if needed)
const isAuthenticated = () => {
  return localStorage.getItem("token"); // true if logged in
};

// private route component
const PrivateRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route path="/signup" element={<SignUp />} />
<Route path="/reset-password" element={<ResetPassword />} />

        {/* PRIVATE STUDENT DASHBOARD */}
        <Route
          path="/student-dashboard"
          element={
            <PrivateRoute>
              <StudentsDashboard />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
