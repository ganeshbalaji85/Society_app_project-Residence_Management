import React from "react";
import { HashRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Provider, useSelector } from "react-redux";
import { store } from "./store";
import LoginPage    from "./components/LoginPage.jsx";
import AdminLayout  from "./pages/AdminLayout.jsx";
import ResidentLayout from "./pages/ResidentLayout.jsx";

function RootRedirect() {
  const currentUser = useSelector((s) => s.auth.currentUser);
  if (!currentUser) return <Navigate to="/login" replace />;
  return <Navigate to={currentUser.role === "admin" ? "/admin/residents" : "/resident/complaints"} replace />;
}

function ProtectedAdmin() {
  const currentUser = useSelector((s) => s.auth.currentUser);
  return currentUser?.role === "admin" ? <AdminLayout /> : <Navigate to="/login" replace />;
}

function ProtectedResident() {
  const currentUser = useSelector((s) => s.auth.currentUser);
  return currentUser?.role === "resident" ? <ResidentLayout /> : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path="/login"      element={<LoginPage />} />
          <Route path="/admin/*"    element={<ProtectedAdmin />} />
          <Route path="/resident/*" element={<ProtectedResident />} />
          <Route path="*"           element={<RootRedirect />} />
        </Routes>
      </Router>
    </Provider>
  );
}
