import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
const router = express.Router();

router.post('/register', async (req,res)=>{
  try{
    const { username,email,password } = req.body;
    if(!username||!email||!password) return res.status(400).json({message:'Missing fields'});
    const exists = await User.findOne({ $or:[{email},{username}] });
    if(exists) return res.status(400).json({message:'User exists'});
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, password: hashed, avatar: '' });
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);
    res.json({ user: { id: user._id, username: user.username, email: user.email, role: user.role }, token });
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'}); }
});

router.post('/login', async (req,res)=>{
  try{
    const { email, password } = req.body;
    if(!email||!password) return res.status(400).json({message:'Missing fields'});
    const user = await User.findOne({ email });
    if(!user) return res.status(400).json({message:'Invalid credentials'});
    const ok = await bcrypt.compare(password, user.password);
    if(!ok) return res.status(400).json({message:'Invalid credentials'});
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);
    res.json({ user: { id: user._id, username: user.username, email: user.email, role: user.role }, token });
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'}); }
});

export default router;
