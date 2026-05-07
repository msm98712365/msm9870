import React from 'react';

export default function DashboardPage() {
  const metrics = [
    { title: 'הכנסה חודשית (MRR)', value: '₪45,000', change: '+12%', color: '#D4AF37', icon: '💰' },
    { title: 'קליניקות פעילות', value: '124', change: '+5', color: '#4299e1', icon: '🏠' },
    { title: 'אחוז נטישה (Churn)', value: '1.2%', change: '-0.2%', color: '#f56565', icon: '📉' },
    { title: 'הודעות AI החודש', value: '12,450', change: '+15%', color: '#ed64a1', icon: '🤖' },
  ];

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ 
        marginBottom: '3rem', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'flex-end',
        borderBottom: '1px solid #e2e8f0',
        paddingBottom: '1.5rem'
      }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', color: '#2d3748', marginBottom: '0.5rem' }}>שלום, מנהל על</h1>
          <p style={{ color: '#718096' }}>הנה מה שקורה במערכת "מיכאל" היום</p>
        </div>
        <div style={{ color: '#718096', fontSize: '0.9rem' }}>{new Date().toLocaleDateString('he-IL')}</div>
      </header>

      {/* Metrics Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
        {metrics.map((m, i) => (
          <div key={i} style={{ 
            backgroundColor: 'white', 
            padding: '2rem', 
            borderRadius: '20px', 
            boxShadow: '0 10px 25px rgba(0,0,0,0.03)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{m.icon}</div>
            <h3 style={{ color: '#718096', fontSize: '1rem', fontWeight: '500', marginBottom: '0.5rem' }}>{m.title}</h3>
            <div style={{ fontSize: '2rem', fontWeight: '800', color: '#2d3748', marginBottom: '0.5rem' }}>{m.value}</div>
            <div style={{ 
              display: 'inline-block',
              padding: '0.25rem 0.75rem',
              borderRadius: '50px',
              backgroundColor: m.change.startsWith('+') ? '#f0fff4' : '#fff5f5',
              color: m.change.startsWith('+') ? '#38a169' : '#e53e3e',
              fontSize: '0.85rem',
              fontWeight: '600'
            }}>
              {m.change}
            </div>
          </div>
        ))}
      </div>

      {/* Main Stats Area */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        
        {/* Recent Clinics Table */}
        <section style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '24px', boxShadow: '0 10px 25px rgba(0,0,0,0.03)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.5rem' }}>קליניקות חדשות</h2>
            <button style={{ color: '#D4AF37', background: 'none', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>צפה בכל הרשימה ←</button>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #edf2f7', textAlign: 'right', color: '#a0aec0', fontSize: '0.9rem' }}>
                <th style={{ padding: '1rem 0' }}>שם הקליניקה</th>
                <th style={{ padding: '1rem 0' }}>בעלים</th>
                <th style={{ padding: '1rem 0' }}>חבילה</th>
                <th style={{ padding: '1rem 0' }}>סטטוס</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'ביוטי ספא דנה', owner: 'דנה כהן', plan: 'Pro', status: 'פעיל' },
                { name: 'נייל ארט מיכל', owner: 'מיכל לוי', plan: 'Basic', status: 'פעיל' },
                { name: 'קליניקת פרימיום', owner: 'רונית אברהם', plan: 'Scale', status: 'בהמתנה' },
              ].map((c, i) => (
                <tr key={i} style={{ borderBottom: i === 2 ? 'none' : '1px solid #edf2f7' }}>
                  <td style={{ padding: '1.2rem 0', fontWeight: '600' }}>{c.name}</td>
                  <td style={{ padding: '1.2rem 0' }}>{c.owner}</td>
                  <td style={{ padding: '1.2rem 0' }}>
                    <span style={{ 
                      padding: '0.3rem 0.8rem', 
                      borderRadius: '6px', 
                      backgroundColor: '#f7fafc', 
                      fontSize: '0.8rem',
                      fontWeight: '700'
                    }}>{c.plan}</span>
                  </td>
                  <td style={{ padding: '1.2rem 0' }}>
                    <span style={{ 
                      color: c.status === 'פעיל' ? '#38a169' : '#dd6b20',
                      fontSize: '0.9rem',
                      fontWeight: 'bold'
                    }}>● {c.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Sidebar/Quick Actions */}
        <aside style={{ display: 'grid', gap: '2rem' }}>
          <div style={{ backgroundColor: '#1a202c', color: 'white', padding: '2rem', borderRadius: '24px' }}>
            <h3 style={{ marginBottom: '1rem', color: '#D4AF37' }}>פעולות מהירות</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.75rem' }}><button style={{ color: 'white', background: 'none', border: 'none', cursor: 'pointer' }}>➕ הוספת קליניקה ידנית</button></li>
              <li style={{ marginBottom: '0.75rem' }}><button style={{ color: 'white', background: 'none', border: 'none', cursor: 'pointer' }}>📣 שלח הודעת מערכת לכולם</button></li>
              <li style={{ marginBottom: '0.75rem' }}><button style={{ color: 'white', background: 'none', border: 'none', cursor: 'pointer' }}>⚙️ עדכון פרומפט AI גלובלי</button></li>
            </ul>
          </div>
          
          <div style={{ backgroundColor: '#D4AF37', color: 'white', padding: '2rem', borderRadius: '24px' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>צריך עזרה?</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '1.5rem' }}>מוקד התמיכה הטכנית של מיכאל זמין עבורך</p>
            <button style={{ backgroundColor: 'white', color: '#D4AF37', border: 'none', padding: '0.8rem 1.5rem', borderRadius: '12px', fontWeight: 'bold' }}>פתיחת קריאה</button>
          </div>
        </aside>

      </div>
    </div>
  );
}
