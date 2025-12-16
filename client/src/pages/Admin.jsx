import React, { useEffect, useState } from 'react';
import axios from 'axios';
const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';
export default function Admin(){
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  useEffect(()=>{ let mounted=true; (async()=>{ try{ const s = await axios.get(API + '/api/admin/stats'); const u = await axios.get(API + '/api/admin/users'); if(mounted){ setStats(s.data); setUsers(u.data); } }catch(e){ console.error(e); } })(); return ()=> mounted=false; }, []);
  return (
    <div className="container py-4"><h3>Admin</h3><div className="d-flex gap-3 my-3"><div className="card p-3 stat">Users: {stats?.users || 0}</div><div className="card p-3 stat">Posts: {stats?.posts || 0}</div></div><div className="card p-3"><h5>Users</h5>{users.map(u=> <div key={u._id} className="user-row">{u.username} - {u.email}</div>)}</div></div>
  )
}
