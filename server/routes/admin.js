import express from 'express';
import User from '../models/User.js';
import Post from '../models/Post.js';
const router = express.Router();

router.get('/stats', async (req,res)=>{
  try{
    const users = await User.countDocuments();
    const posts = await Post.countDocuments();
    res.json({ users, posts });
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'}); }
});

router.get('/users', async (req,res)=>{
  try{
    const users = await User.find().select('-password');
    res.json(users);
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'}); }
});

router.get('/make-admin/:email', async (req,res)=>{
  try{
    await User.updateOne({ email: req.params.email }, { $set: { role: 'admin' } });
    res.send('ADMIN ROLE SET');
  }catch(err){ res.status(500).send(err.message); }
});

export default router;
