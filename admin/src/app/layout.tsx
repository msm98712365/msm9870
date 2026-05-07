import React from 'react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif', backgroundColor: '#f5f7f9' }}>
      {/* Sidebar */}
      <aside style={{ width: '260px', backgroundColor: '#1a202c', color: 'white', padding: '1.5rem' }}>
        <h2 style={{ color: '#D4AF37', marginBottom: '2rem' }}>Michael Admin</h2>
        <nav>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ padding: '0.75rem 0', borderBottom: '1px solid #2d3748' }}>
              <a href="#" style={{ color: 'white', textDecoration: 'none' }}>דאשבורד ראשי</a>
            </li>
            <li style={{ padding: '0.75rem 0', borderBottom: '1px solid #2d3748' }}>
              <a href="#" style={{ color: 'white', textDecoration: 'none' }}>ניהול קליניקות</a>
            </li>
            <li style={{ padding: '0.75rem 0', borderBottom: '1px solid #2d3748' }}>
              <a href="#" style={{ color: 'white', textDecoration: 'none' }}>אוטומציות (Green API)</a>
            </li>
            <li style={{ padding: '0.75rem 0', borderBottom: '1px solid #2d3748' }}>
              <a href="#" style={{ color: 'white', textDecoration: 'none' }}>חיוב ומנויים</a>
            </li>
            <li style={{ padding: '0.75rem 0', borderBottom: '1px solid #2d3748' }}>
              <a href="#" style={{ color: 'white', textDecoration: 'none' }}>תבניות ו-AI</a>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '2rem' }}>
        {children}
      </main>
    </div>
  );
}
