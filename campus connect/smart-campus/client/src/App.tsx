import React, { useState, useEffect } from 'react';
import API, { setAccessToken } from './lib/api';

export default function App(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');

  async function login(e:any){
    e.preventDefault();
    const res = await API.post('/api/auth/login', { email, password }, { withCredentials: true });
    const at = res.data.accessToken;
    setToken(at);
    setAccessToken(at);
  }

  async function refresh(){
    try{
      const res = await API.post('/api/auth/refresh-token', {}, { withCredentials: true });
      setToken(res.data.accessToken);
      setAccessToken(res.data.accessToken);
    }catch(e){
      console.error('refresh failed', e);
    }
  }

  async function loadAnnouncements(){
    try{
      const res = await API.get('/api/announcements');
      setAnnouncements(res.data);
    }catch(e){
      console.error('load announcements failed', e);
    }
  }

  async function createAnnouncement(e:any){
    e.preventDefault();
    try{
      await API.post('/api/announcements', {
        title: newTitle,
        body: newBody,
        type: 'event',
        audience: { roles: ['student'], departmentIds: [], classIds: [] },
        attachments: [],
        expiresAt: new Date(Date.now() + 7*24*60*60*1000).toISOString()
      });
      setNewTitle('');
      setNewBody('');
      await loadAnnouncements();
    }catch(e){
      console.error('create announcement failed', e);
    }
  }

  useEffect(() => {
    if (token) loadAnnouncements();
  }, [token]);

  return (
    <div style={{padding:20}}>
      <h1>Smart Campus</h1>
      <section style={{marginBottom:20}}>
        <h2>Login</h2>
        <form onSubmit={login}>
          <div>
            <label>Email</label>
            <input value={email} onChange={e=>setEmail(e.target.value)} />
          </div>
          <div>
            <label>Password</label>
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          </div>
          <button type="submit">Login</button>
        </form>
        <div style={{marginTop:12}}>
          {token ? <div><h3>Access Token</h3><textarea rows={6} cols={80} value={token} readOnly/></div>
          : <div>No token</div>}
          <div style={{marginTop:8}}>
            <button onClick={refresh}>Refresh Token</button>
          </div>
        </div>
      </section>

      <section style={{marginBottom:20}}>
        <h2>Announcements</h2>
        <form onSubmit={createAnnouncement}>
          <div>
            <label>Title</label>
            <input value={newTitle} onChange={e=>setNewTitle(e.target.value)} />
          </div>
          <div>
            <label>Body</label>
            <textarea value={newBody} onChange={e=>setNewBody(e.target.value)} />
          </div>
          <button type="submit">Create Announcement</button>
        </form>
      </section>

      <section>
        <h2>Latest Announcements</h2>
        {announcements.length === 0 ? (
          <p>No announcements yet.</p>
        ) : (
          <ul>
            {announcements.map(item => (
              <li key={item._id} style={{marginBottom:12, border:'1px solid #ccc', padding:10}}>
                <strong>{item.title}</strong>
                <p>{item.body}</p>
                <small>Type: {item.type}</small>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
