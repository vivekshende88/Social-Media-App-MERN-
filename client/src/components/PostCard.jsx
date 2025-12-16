import React, { useState } from 'react';
export default function PostCard({post, onLike, onSave}){
  const [liked, setLiked] = useState(false);
  function handleLike(){ setLiked(!liked); onLike(post._id); }
  return (
    <div className="post card mb-4">
      <div className="post-header p-3 d-flex align-items-center">
        <div className="avatar">{post.author?.username?.charAt(0)?.toUpperCase()}</div>
        <div className="ms-2">
          <div className="fw-bold">{post.author?.username}</div>
          <div className="small text-muted">{new Date(post.createdAt).toLocaleString()}</div>
        </div>
      </div>
      {post.media && <div className="post-media"><img src={post.media} alt=""/></div>}
      <div className="p-3">
        <div className="d-flex gap-2 mb-2">
          <button className={`btn btn-like ${liked? 'liked':''}`} onClick={handleLike}>❤</button>
          <button className="btn btn-outline-secondary btn-sm" onClick={()=>onSave(post._id)}>Save</button>
        </div>
        <div className="post-caption">{post.text}</div>
      </div>
    </div>
  )
}
