import express from 'express';
import Chat from '../models/Chat.js';
const router = express.Router();

router.post('/get-or-create', async (req,res)=>{
  try{
    const { a,b } = req.body;
    if(!a || !b) return res.status(400).json({message:'Provide user ids'});
    let chat = await Chat.findOne({ participants: { $all: [a,b] } });
    if(!chat) chat = await Chat.create({ participants: [a,b], messages: [] });
    res.json(chat);
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'}); }
});

router.post('/:chatId/message', async (req,res)=>{
  try{
    const { from, to, text } = req.body;
    const chat = await Chat.findById(req.params.chatId);
    if(!chat) return res.status(404).json({message:'Chat not found'});
    chat.messages.push({ from, to, text, createdAt: new Date() });
    await chat.save();
    res.json(chat);
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'}); }
});

export default router;
