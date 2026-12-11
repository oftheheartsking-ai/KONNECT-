
import React, { useState } from 'react';

export default function App() {
  const [page, setPage] = useState('Home');
  const [liked, setLiked] = useState(false);
  const [search, setSearch] = useState('');
  const [post, setPost] = useState('');
  const [posts, setPosts] = useState([]);

  const nav = ['Home', 'Explore', 'Profile'];

  return (
    <div style={{
      background: '#101020',
      color: 'white',
      minHeight: '100vh',
      padding: 20,
      fontFamily: 'Arial'
    }}>
      <h1 style={{color:'#8b5cf6'}}>KONNECT</h1>
      <p>Connect. Share. Discover.</p>

      <nav style={{display:'flex', gap:10}}>
        {nav.map(item => (
          <button key={item}
            onClick={() => setPage(item)}
            style={{
              padding:10,
              background: page === item ? '#8b5cf6' : '#202038',
              color:'white',
              border:0,
              borderRadius:8
            }}>
            {item}
          </button>
        ))}
      </nav>

      <hr />

      {page === 'Home' && (
        <>
          <h2>Welcome to KONNECT!</h2>
          <p>Your community starts here.</p>
          <button onClick={() => setLiked(!liked)}>
            {liked ? '❤️ Liked' : '🤍 Like'}
          </button>
        </>
      )}

      {page === 'Explore' && (
        <>
          <h2>Explore</h2>
          <input
            placeholder="Search KONNECT..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{padding:12, width:'90%', borderRadius:8}}
          />
          <p>Searching: {search}</p>
        </>
      )}

      {page === 'Profile' && (
        <>
          <h2>Your Profile</h2>
          <p>Welcome to your KONNECT profile.</p>
          <h3>Create a post</h3>
          <textarea
            value={post}
            onChange={e => setPost(e.target.value)}
            placeholder="What's happening?"
            style={{width:'95%', padding:10}}
          />
          <br /><br />
          <button onClick={() => {
            if (post.trim()) {
              setPosts([...posts, post]);
              setPost('');
            }
          }}>
            Publish
          </button>
          <h3>Your posts</h3>
          {posts.map((p, i) => <p key={i}>{p}</p>)}
        </>
      )}
    </div>
  );
}
