import React, { useContext, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';
export default function Register(){
  const [username,setUsername]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const { setUser, setToken } = useContext(AuthContext);
  const nav = useNavigate();
  async function submit(e){ e.preventDefault(); try{ const res = await axios.post(API + '/api/auth/register', { username, email, password }); setUser(res.data.user); setToken(res.data.token); nav('/'); }catch(err){ alert(err.response?.data?.message || err.message); } }
  return (
    <div className="auth-shell"><form className="auth-card" onSubmit={submit}><h4>Create account</h4><input className="form-control mb-2" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} /><input className="form-control mb-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /><input className="form-control mb-2" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} /><button className="btn btn-primary w-100">Register</button></form></div>
  )
}
