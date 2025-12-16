import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';
export default function Profile(){
  const { user } = useContext(AuthContext);
  const [me, setMe] = useState(null);
  const [posts, setPosts] = useState([]);
  useEffect(()=>{ if(user) axios.get(API + '/api/users/' + user.id).then(r=>setMe(r.data)); loadPosts(); }, [user]);
  async function loadPosts(){ try{ const res = await axios.get(API + '/api/posts'); setPosts(res.data.filter(p=> p.author?._id === (user?.id||''))); }catch(e){console.error(e);} }
  if(!user) return <div className="container py-4">Login to see profile</div>;
  return (
    <div className="ig-layout">
      <main className="profile-main">
        <div className="profile-header card p-3 d-flex align-items-center gap-3">
          <div className="avatar large">{user.username.charAt(0).toUpperCase()}</div>
          <div>
            <h4>{me?.username}</h4>
            <div className="small text-muted">{me?.email}</div>
            <div className="mt-2 small">Followers: {me?.followers?.length || 0}</div>
          </div>
        </div>
        <div className="profile-grid mt-3">
          {posts.map(p=> <div className="grid-item" key={p._id}><img src={p.media||'https://via.placeholder.com/400'} alt=""/></div>)}
        </div>
      </main>
      <aside className="right">
        <div className="card p-3"><h6>Saved</h6><p className="small text-muted">Saved posts</p></div>
      </aside>
    </div>
  )
}
