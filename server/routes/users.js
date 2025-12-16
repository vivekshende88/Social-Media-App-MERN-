import express from 'express';
import User from '../models/User.js';
const router = express.Router();

router.get('/:id', async (req,res)=>{
  try{
    const u = await User.findById(req.params.id).select('-password');
    if(!u) return res.status(404).json({message:'Not found'});
    res.json(u);
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'}); }
});

router.post('/:id/follow', async (req,res)=>{
  try{
    const target = await User.findById(req.params.id);
    const { userId } = req.body;
    if(!target) return res.status(404).json({message:'Target not found'});
    if(target.followers.includes(userId)){
      target.followers = target.followers.filter(f => f.toString() !== userId);
      await target.save();
      await User.findByIdAndUpdate(userId, { $pull: { following: target._id }});
      return res.json({ followed:false });
    } else {
      target.followers.push(userId);
      await target.save();
      await User.findByIdAndUpdate(userId, { $addToSet: { following: target._id }});
      return res.json({ followed:true });
    }
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'}); }
});

export default router;
