import mongoose from 'mongoose';
const PostSchema = new mongoose.Schema({
  author:{type:mongoose.Schema.Types.ObjectId, ref:'User', required:true},
  text:String,
  media:String,
  likes:[{type:mongoose.Schema.Types.ObjectId, ref:'User'}],
  comments:[{ user:{type:mongoose.Schema.Types.ObjectId, ref:'User'}, text:String, createdAt:Date }],
}, { timestamps: true });
export default mongoose.model('Post', PostSchema);
