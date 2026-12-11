
import React, { useEffect, useState } from 'react';
import { supabase } from './supabase';

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState('Home');
  const [liked, setLiked] = useState(false);
  const [search, setSearch] = useState('');
  const [post, setPost] = useState('');
  const [posts, setPosts] = useState([]);
  const [reactions, setReactions] = useState([]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [register, setRegister] = useState(false);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) setMessage(error.message);
      setSession(data?.session ?? null);
      setLoading(false);
    });

    const { data: { subscription } } =
      supabase.auth.onAuthStateChange((_event, session) => {
        setSession(session);
        setLoading(false);
      });

    return () => subscription.unsubscribe();
  }, []);
useEffect(() => {
  if (!session) return;

useEffect(() => {
  if (!session) return;

  async function loadPosts() {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.log(error.message);
      return;
    }

    setPosts(data || []);

    const { data: reactionData, error: reactionError } = await supabase
      .from('reactions')
      .select('*');

    if (reactionError) {
  alert('Reaction loading error: ' + reactionError.message);
  return;
}

alert('Reactions loaded: ' + reactionData.length);

    setReactions(reactionData || []);
 console.log('Loaded reactions:', reactionData); 
  }

  loadPosts();
}, [session]); {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.log(error.message);
      return;
    }

    setPosts(data || []);
  }

  loadPosts();
}, [session]);
  async function handleAuth() {
    setMessage('');

    if (!email.trim() || !password) {
      setMessage('Enter your email and password.');
      return;
    }

    setBusy(true);

    const result = register
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });

    setBusy(false);

    if (result.error) {
      setMessage(result.error.message);
    } else if (register && !result.data.session) {
      setMessage('Account created! Check your email to confirm registration.');
    } else {
      setMessage(register ? 'Welcome to KONNECT!' : 'Login successful!');
    }
  }

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();
    if (error) setMessage(error.message);
  }

  if (loading) {
    return <div style={{background:'#101020',color:'white',padding:30}}>
      Loading KONNECT...
    </div>;
  }

  if (!session) {
    return (
      <div style={{
        background:'#101020', color:'white',
        minHeight:'100vh', padding:25,
        fontFamily:'Arial', textAlign:'center'
      }}>
        <h1 style={{color:'#8b5cf6'}}>KONNECT</h1>
        <p>Connect. Share. Discover.</p>

        <h2>{register ? 'Create Account' : 'Welcome Back'}</h2>

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={{padding:13,width:'90%',margin:8}}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{padding:13,width:'90%',margin:8}}
        />

        <br/><br/>

        <button onClick={handleAuth} disabled={busy}
          style={{padding:13,background:'#8b5cf6',
          color:'white',border:0,borderRadius:8}}>
          {busy ? 'Please wait...' : register ? 'Sign Up' : 'Log In'}
        </button>

        <p>{message}</p>

        <button onClick={() => {
          setRegister(!register);
          setMessage('');
        }} style={{background:'transparent',color:'#a78bfa',border:0}}>
          {register
            ? 'Already have an account? Log in'
            : 'New to KONNECT? Sign up'}
        </button>
      </div>
    );
  }

  const nav = ['Home', 'Explore', 'Profile'];

  return (
    <div style={{
      background:'#101020',color:'white',
      minHeight:'100vh',padding:20,fontFamily:'Arial'
    }}>
      <h1 style={{color:'#8b5cf6'}}>KONNECT</h1>
      <p>Connect. Share. Discover.</p>

      <p>Logged in as: {session.user.email}</p>

      <nav style={{display:'flex',gap:10,flexWrap:'wrap'}}>
        {nav.map(item => (
          <button key={item}
            onClick={() => setPage(item)}
            style={{
              padding:10,
              background:page === item ? '#8b5cf6':'#202038',
              color:'white',border:0,borderRadius:8
            }}>
            {item}
          </button>
        ))}
      </nav>

      <hr/>

      {page === 'Home' && (
        <>
          <h2>Welcome to KONNECT!</h2>
          <p>Your community starts here.</p>
          <button onClick={() => setLiked(!liked)}>
            {liked ? '❤️ Liked':'🤍 Like'}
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
            style={{padding:12,width:'90%',borderRadius:8}}
          />
          <p>Searching: {search}</p>
        </>
      )}

      {page === 'Profile' && (
        <>
          <h2>Your Profile</h2>
          <h3>Create a post</h3>

          <textarea
            value={post}
            onChange={e => setPost(e.target.value)}
            placeholder="What's happening?"
            style={{width:'95%',padding:10}}
          />

          <br/><br/>

          <button onClick={async () => {
  if (!post.trim()) return;

  const { data, error } = await supabase
    .from('posts')
    .insert({
      user_id: session.user.id,
      content: post.trim()
    })
    .select()
    .single();

  if (error) {
    alert(error.message);
    return;
  }

  setPosts([...posts, data]);
  setPost('');
  alert('Your post is live on KONNECT!');
}}>
  Publish
</button>

          <h3>Your posts</h3>
          
{posts.map((p) => {
  const postReactions = reactions.filter(
  r => String(r.post_id) === String(p.id)
);

  return (
    <div key={p.id} style={{
      background:'#202038',
      padding:15,
      marginTop:12,
      borderRadius:10
    }}>
      <strong>@Happy_official</strong>
      <p>{p.content}</p>

      <div style={{
        display:'flex',
        flexWrap:'wrap',
        gap:8,
        marginTop:12
      }}>
        {[
          ['like', '👍'],
          ['love', '❤️'],
          ['laugh', '😂'],
          ['wow', '😮'],
          ['sad', '😢'],
          ['angry', '😡']
        ].map(([type, emoji]) => {
          const selected = postReactions.some(
            r => r.user_id === session.user.id && r.reaction === type
          );

          const count = postReactions.filter(
            r => r.reaction === type
          ).length;

          return (
            <button
              key={type}
              onClick={async () => {
                const existing = postReactions.find(
                  r => r.user_id === session.user.id
                );

                if (existing?.reaction === type) {
                  const { error } = await supabase
                    .from('reactions')
                    .delete()
                    .eq('post_id', p.id)
                    .eq('user_id', session.user.id);

                  if (error) {
                    alert(error.message);
                    return;
                  }

                  setReactions(old =>
                    old.filter(r =>
                      !(r.post_id === p.id &&
                        r.user_id === session.user.id)
                    )
                  );
                } else {
                  const { data, error } = await supabase
                    .from('reactions')
                    .upsert({
                      post_id: p.id,
                      user_id: session.user.id,
                      reaction: type
                    }, {
                      onConflict: 'post_id,user_id'
                    })
                    .select()
                    .single();

                  if (error) {
                    alert(error.message);
                    return;
                  }

                  setReactions(old => [
                    ...old.filter(r =>
                      !(r.post_id === p.id &&
                        r.user_id === session.user.id)
                    ),
                    data
                  ]);
                }
              }}
              style={{
                padding:'7px 10px',
                borderRadius:20,
                border:selected ? '2px solid #8b5cf6' : '1px solid #444',
                background:selected ? '#38305c' : '#101020',
                color:'white'
              }}
            >
              {emoji} {count || ''}
            </button>
          );
        })}
      </div>
    </div>
  );
})}

        </>
      )}

      <hr/>

      <button onClick={handleLogout}
        style={{padding:10,background:'#8b5cf6',
        color:'white',border:0,borderRadius:8}}>
        Log Out
      </button>
    </div>
  );
}

