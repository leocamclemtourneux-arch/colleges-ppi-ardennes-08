export default function App() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f4f6f8',
        padding: '40px',
        fontFamily: 'Arial'
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          background: 'white',
          borderRadius: '24px',
          padding: '40px',
          boxShadow: '0 12px 30px rgba(0,0,0,0.08)'
        }}
      >
        <h1
          style={{
            color: '#7A243C',
            marginBottom: '10px'
          }}
        >
          Cockpit PPI Collèges Ardennes
        </h1>

        <p
          style={{
            color: '#555',
            marginBottom: '30px'
          }}
        >
          Application de gestion patrimoniale des collèges
        </p>

        <button
          onClick={() => alert('Application prête')}
          style={{
            background: '#7A243C',
            color: 'white',
            border: 'none',
            borderRadius: '16px',
            padding: '14px 24px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          Tester l’application
        </button>
      </div>
    </div>
  );
}