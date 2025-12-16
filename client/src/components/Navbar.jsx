import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
export default function Navbar(){
  const { user, setUser, setToken } = useContext(AuthContext);
  const nav = useNavigate();
  function logout(){ setUser(null); setToken(null); localStorage.removeItem('token'); localStorage.removeItem('user'); nav('/login'); }
  return (
    <header className="ig-navbar">
      <div className="ig-inner">
        <div className="left"><div className="logo">SocialMERN</div></div>
        <div className="center"><input className="ig-search" placeholder="Search"/></div>
        <div className="right">
          <Link to="/">Home</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/chat">Messages</Link>
          <Link to="/admin">Admin</Link>
          {user? <button className="btn btn-outline-secondary btn-sm ms-2" onClick={logout}>Logout</button> : <Link to="/login" className="btn btn-primary btn-sm ms-2">Login</Link>}
        </div>
      </div>
    </header>
  );
}
