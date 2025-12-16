import React, { createContext, useEffect, useState } from 'react';
export const AuthContext = createContext();
export function AuthProvider({ children }){
  const [user, setUser] = useState(()=> { try{ return JSON.parse(localStorage.getItem('user')); }catch(e){ return null } });
  const [token, setToken] = useState(()=> localStorage.getItem('token'));
  useEffect(()=> { try{ localStorage.setItem('user', JSON.stringify(user)); }catch(e){} if(token) localStorage.setItem('token', token); }, [user, token]);
  return <AuthContext.Provider value={{ user, setUser, token, setToken }}>{children}</AuthContext.Provider>
}
