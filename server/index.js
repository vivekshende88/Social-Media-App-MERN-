import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import authRoutes from './routes/auth.js';
import postRoutes from './routes/posts.js';
import chatRoutes from './routes/chats.js';
import adminRoutes from './routes/admin.js';
import userRoutes from './routes/users.js';

dotenv.config();
const app = express();
const server = http.createServer(app);
app.use(cors({ origin: ['http://localhost:3000'], credentials: true }));
app.use(bodyParser.json({limit:'10mb'}));

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/chats', chatRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/users', userRoutes);

app.get('/api/test', (req,res)=> res.json({message:'API working'}));

const io = new Server(server, { cors: { origin: '*' } });
io.on('connection', socket => {
  console.log('socket connected', socket.id);
  socket.on('join', (id) => socket.join(id));
  socket.on('sendMessage', (payload) => {
    io.to(payload.to).emit('receiveMessage', payload);
  });
  socket.on('disconnect', ()=> {});
});

const PORT = process.env.PORT || 5000;
async function start(){
  try{
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');
    server.listen(PORT, ()=> console.log('Server running on', PORT));
  }catch(err){
    console.error(err);
    process.exit(1);
  }
}
start();
