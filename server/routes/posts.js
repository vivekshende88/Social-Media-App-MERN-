import express from 'express';
import Post from '../models/Post.js';
import User from '../models/User.js';
const router = express.Router();

router.post('/', async (req,res)=>{
  try{
    const { authorId, text, media } = req.body;
    const post = await Post.create({ author: authorId, text, media });
    res.json(await post.populate('author', 'username avatar'));
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'}); }
});

router.get('/', async (req,res)=>{
  try{
    const posts = await Post.find().populate('author', 'username avatar').sort({createdAt:-1});
    res.json(posts);
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'}); }
});

router.post('/:id/like', async (req,res)=>{
  try{
    const { userId } = req.body;
    const post = await Post.findById(req.params.id);
    if(!post) return res.status(404).json({message:'Not found'});
    const idx = post.likes.findIndex(l=> l.toString() === userId);
    if(idx>=0) post.likes.splice(idx,1); else post.likes.push(userId);
    await post.save();
    res.json({ likes: post.likes.length });
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'}); }
});

router.post('/:id/save', async (req,res)=>{
  try{
    const { userId } = req.body;
    const user = await User.findById(userId);
    if(!user) return res.status(404).json({message:'User not found'});
    if(!user.savedPosts.includes(req.params.id)) user.savedPosts.push(req.params.id);
    await user.save();
    res.json({ saved:true });
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'}); }
});

export default router;
