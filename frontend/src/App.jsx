import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Rules from "./pages/Rules.jsx";
import CreateRule from "./pages/CreateRule.jsx";
import Logs from "./pages/Logs.jsx";
import Reports from "./pages/Reports.jsx";
import Settings from "./pages/Settings.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import { getToken } from "./auth.js";

function ProtectedLayout({ children, title }) {
  const token = getToken();
  if (!token) return <Navigate to="/login" replace />;

  return (
    <div className="layout">
      <Sidebar />
      <div className="main">
        <Topbar title={title} />
        {children}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedLayout title="Dashboard">
              <Dashboard />
            </ProtectedLayout>
          }
        />

        <Route
          path="/rules"
          element={
            <ProtectedLayout title="Firewall Rules">
              <Rules />
            </ProtectedLayout>
          }
        />

        <Route
          path="/rules/create"
          element={
            <ProtectedLayout title="Create Rule">
              <CreateRule />
            </ProtectedLayout>
          }
        />

        <Route
          path="/logs"
          element={
            <ProtectedLayout title="Audit Logs">
              <Logs />
            </ProtectedLayout>
          }
        />

        <Route
          path="/reports"
          element={
            <ProtectedLayout title="Reports Center">
              <Reports />
            </ProtectedLayout>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedLayout title="Settings">
              <Settings />
            </ProtectedLayout>
          }
        />

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
