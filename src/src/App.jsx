import React from 'react';

export default function App() {
  return (
    <div style={{
      background: '#101020',
      color: 'white',
      minHeight: '100vh',
      fontFamily: 'Arial',
      padding: '20px'
    }}>
      <h1 style={{color: '#7C5CFF'}}>KONNECT</h1>
      <p>Connect. Share. Discover.</p>

      <hr />

      <h2>Welcome to KONNECT 👋</h2>
      <p>Your world. Your people. Your platform.</p>

      <button style={{
        background: '#7C5CFF',
        color: 'white',
        padding: '12px 25px',
        border: 'none',
        borderRadius: '8px'
      }}>
        Get Started
      </button>
    </div>
  );
}
