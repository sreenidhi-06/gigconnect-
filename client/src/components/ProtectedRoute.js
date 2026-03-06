import { Navigate } from "react-router-dom";

// Reads directly from localStorage — no api.js imports needed
function isAuthenticated() {
  return !!localStorage.getItem("token");
}

function getUserRole() {
  return localStorage.getItem("role"); // 'client' | 'worker'
}

export default function ProtectedRoute({ children, requiredRole }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && getUserRole() !== requiredRole) {
    const role = getUserRole();
    return <Navigate to={role === "client" ? "/client-dashboard" : "/dashboard"} replace />;
  }

  return children;
}
