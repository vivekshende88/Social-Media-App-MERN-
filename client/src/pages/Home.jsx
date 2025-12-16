import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import StoryCarousel from '../components/StoryCarousel';
import PostCard from '../components/PostCard';
const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';
export default function Home(){
  const { user } = useContext(AuthContext);
  const [stories] = useState(['alice','bob','carol','dave','eva']);
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState('');
  const [media, setMedia] = useState('');
  useEffect(()=> load(), []);
  async function load(){ try{ const res = await axios.get(API + '/api/posts'); setPosts(res.data); }catch(e){ console.error(e); } }
  async function create(){ if(!user) return alert('Login to post'); try{ await axios.post(API + '/api/posts', { authorId: user.id, text, media }); setText(''); setMedia(''); load(); }catch(e){ console.error(e); alert('Error'); } }
  async function like(id){ try{ await axios.post(API + `/api/posts/${id}/like`, { userId: user.id }); load(); }catch(e){console.error(e);} }
  async function save(id){ try{ await axios.post(API + `/api/posts/${id}/save`, { userId: user.id }); alert('Saved'); }catch(e){console.error(e);} }
  return (
    <div className="ig-layout">
      <aside className="left">
        <div className="card p-3 profile-card">
          <div className="d-flex gap-3 align-items-center"><div className="avatar large">{user? user.username.charAt(0).toUpperCase():'G'}</div><div><div className="fw-bold">{user? user.username:'Guest'}</div><div className="small text-muted">{user? user.email:'Login'}</div></div></div>
        </div>
        <div className="card p-3 mt-3"><h6>Explore</h6><p className="small text-muted">Find people</p></div>
      </aside>
      <main className="feed">
        <div className="card p-3 mb-3 compose">
          <StoryCarousel items={stories} />
          <textarea className="form-control mt-3" placeholder="Write a caption..." value={text} onChange={e=>setText(e.target.value)} />
          <input className="form-control mt-2" placeholder="Image URL" value={media} onChange={e=>setMedia(e.target.value)} />
          <div className="d-flex justify-content-end mt-2"><button className="btn btn-primary" onClick={create}>Post</button></div>
        </div>
        {posts.map(p=><PostCard key={p._id} post={p} onLike={like} onSave={save} />)}
      </main>
      <aside className="right">
        <div className="card p-3"><h6>Suggestions</h6><p className="small text-muted">People to follow</p></div>
      </aside>
    </div>
  )
}
