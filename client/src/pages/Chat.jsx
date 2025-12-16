import React, { useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';
const socket = io(API);
export default function Chat(){
  const { user } = useContext(AuthContext);
  const [recipient, setRecipient] = useState('');
  const [chat, setChat] = useState(null);
  const [msg, setMsg] = useState('');
  const [messages, setMessages] = useState([]);
  useEffect(()=> {
    function onConnect(){ if(user) socket.emit('join', user.id); }
    function onReceive(p){ setMessages(prev=>[...prev, p]); }
    socket.on('connect', onConnect);
    socket.on('receiveMessage', onReceive);
    return ()=> { socket.off('connect', onConnect); socket.off('receiveMessage', onReceive); }
  }, [user]);
  async function start(){ try{ const res = await axios.post(API + '/api/chats/get-or-create', { a: user.id, b: recipient }); setChat(res.data); setMessages(res.data.messages || []); }catch(e){ console.error(e); } }
  async function send(){ if(!chat) return; const payload = { chatId: chat._id, from: user.id, to: recipient, text: msg }; await axios.post(API + `/api/chats/${chat._id}/message`, payload); socket.emit('sendMessage', payload); setMessages(prev=>[...prev, {...payload, createdAt: new Date()}]); setMsg(''); }
  return (
    <div className="container py-4"><h3>Messages</h3>{!user? <p>Login to chat</p> : (<div className="row"><div className="col-md-4"><input className="form-control mb-2" placeholder="Recipient userId" value={recipient} onChange={e=>setRecipient(e.target.value)} /><button className="btn btn-primary" onClick={start}>Load</button></div><div className="col-md-8"><div className="chat-window p-3 d-flex flex-column">{messages.map((m,i)=>(<div key={i} className={`message ${m.from===user.id? 'me':'other'}`}>{m.text}</div>))}</div><div className="d-flex gap-2 mt-2"><input className="form-control" value={msg} onChange={e=>setMsg(e.target.value)} /><button className="btn btn-primary" onClick={send}>Send</button></div></div></div>)}</div>
  )
}
