import React from 'react';
import { supabase } from './supabase';

export default function App() {
  return (
    <div style={{background:'#101020', color:'white', minHeight:'100vh', padding:20}}>
      <h1 style={{color:'#8b5cf6'}}>KONNECT</h1>
      <p>Connect. Share. Discover.</p>

      <nav style={{display:'flex', gap:15}}>
        <span>🏠 Home</span>
        <span>🔍 Explore</span>
        <span>👤 Profile</span>
      </nav>

      <hr />

      <h2>Your Feed</h2>

      <div style={{background:'#202038', padding:15, borderRadius:12}}>
        <h3>Welcome to KONNECT!</h3>
        <p>Your community starts here.</p>
        <button>❤️ Like</button>
      </div>

      <p style={{marginTop:30, color:'#aaa'}}>
        More features coming soon.
      </p>
    </div>
  );
}
