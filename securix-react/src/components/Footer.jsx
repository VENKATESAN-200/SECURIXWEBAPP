import React from "react";
import { useLocation } from "react-router-dom";

export default function Footer() {
  const location = useLocation();

  // Hide footer on admin dashboard
  if (location.pathname === '/admin-dashboard') {
    return null;
  }

  return (
    <footer className="site-footer">
      <div style={{ color: '#00C853', marginBottom: '10px', fontWeight: '600' }}>SECURIX SERVICE</div>
      <div>© 2026 Securix Service — All Rights Reserved.</div>
      <div style={{ marginTop: '10px', fontSize: '0.7rem', color: '#00C853' }}>Scan • Connect • Grow</div>
    </footer>
  );
}
