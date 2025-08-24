// src/shared/pages/NotFoundPage.jsx

export const NotFoundPage = () => {
  return (
    <div style={{
      textAlign: 'center',
      padding: '40px 20px',
      fontFamily: 'Arial, sans-serif',
      color: '#333',
    }}>
      <h1 style={{ fontSize: '48px', color: '#e74c3c', margin: '0' }}>404</h1>
      <h2 style={{ margin: '10px 0' }}>Page Not Found</h2>
      <p style={{ color: '#666', marginBottom: '20px' }}>
        Sorry, the page you are looking for does not exist.
      </p>
      <a
        href="/"
        style={{
          backgroundColor: '#0066ff',
          color: 'white',
          padding: '10px 20px',
          textDecoration: 'none',
          borderRadius: '4px',
          fontSize: '14px',
        }}
      >
        Go to Home
      </a>
    </div>
  );
};

export default NotFoundPage;