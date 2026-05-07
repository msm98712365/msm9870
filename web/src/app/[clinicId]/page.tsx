export default function ClinicPage({ params }: { params: { clinicId: string } }) {
  const { clinicId } = params;

  return (
    <div style={{ 
      padding: '0', 
      margin: '0',
      fontFamily: "'Inter', sans-serif", 
      background: 'linear-gradient(135deg, #FFF9F9 0%, #FFD1DC 100%)', 
      minHeight: '100vh',
      color: '#4A4A4A'
    }}>
      {/* Hero Section */}
      <header style={{ 
        height: '40vh', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'rgba(255, 255, 255, 0.2)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.3)',
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
        textAlign: 'center',
        padding: '0 1rem'
      }}>
        <h1 style={{ 
          fontSize: '3rem', 
          color: '#D4AF37', 
          textShadow: '2px 2px 4px rgba(0,0,0,0.05)',
          marginBottom: '0.5rem',
          letterSpacing: '-1px'
        }}>
          {clinicId}
        </h1>
        <p style={{ fontSize: '1.2rem', opacity: 0.8 }}>יופי, אסתטיקה וטיפוח בהתאמה אישית</p>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: '900px', margin: '-50px auto 0', padding: '0 1.5rem 5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          
          {/* Booking Card */}
          <section style={{ 
            background: 'rgba(255, 255, 255, 0.7)', 
            backdropFilter: 'blur(8px)',
            padding: '2.5rem', 
            borderRadius: '24px', 
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
            border: '1px solid rgba(255, 255, 255, 0.5)',
            textAlign: 'center',
            transition: 'transform 0.3s ease'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📅</div>
            <h2 style={{ marginBottom: '1rem', color: '#D4AF37' }}>זימון תור בקליק</h2>
            <p style={{ marginBottom: '2rem', opacity: 0.7 }}>בחרי את הטיפול המתאים לך וראי זמנים פנויים ביומן</p>
            <button style={{ 
              backgroundColor: '#D4AF37', 
              color: 'white', 
              border: 'none', 
              padding: '1.2rem 2.5rem', 
              borderRadius: '50px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              boxShadow: '0 10px 20px rgba(212, 175, 55, 0.3)',
              width: '100%'
            }}>
              לקביעת תור עכשיו
            </button>
          </section>

          {/* Shop Card */}
          <section style={{ 
            background: 'rgba(255, 255, 255, 0.7)', 
            backdropFilter: 'blur(8px)',
            padding: '2.5rem', 
            borderRadius: '24px', 
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
            border: '1px solid rgba(255, 255, 255, 0.5)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛍️</div>
            <h2 style={{ marginBottom: '1rem', color: '#D4AF37' }}>החנות הדיגיטלית</h2>
            <p style={{ marginBottom: '2rem', opacity: 0.7 }}>מגוון מוצרי טיפוח פרימיום שמחכים לך בקליניקה</p>
            <button style={{ 
              backgroundColor: 'white', 
              color: '#D4AF37', 
              border: '2px solid #D4AF37', 
              padding: '1.2rem 2.5rem', 
              borderRadius: '50px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              width: '100%'
            }}>
              צפייה במוצרים
            </button>
          </section>

        </div>

        {/* Services List */}
        <section style={{ marginTop: '4rem' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#4A4A4A' }}>השירותים שלנו</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {['טיפולי פנים', 'מניקור פדיקור', 'עיצוב גבות', 'הסרת שיער בלייזר'].map((service, i) => (
              <div key={i} style={{ 
                background: 'white', 
                padding: '1.5rem', 
                borderRadius: '16px', 
                textAlign: 'center',
                boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
              }}>
                <h3 style={{ fontSize: '1.1rem' }}>{service}</h3>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer style={{ textAlign: 'center', padding: '3rem', opacity: 0.5, fontSize: '0.9rem' }}>
        &copy; 2026 Michael App. כל הזכויות שמורות.
      </footer>
    </div>
  );
}
