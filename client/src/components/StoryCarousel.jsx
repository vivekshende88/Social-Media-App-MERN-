import React from 'react';
export default function StoryCarousel({items}){
  return (
    <div className="story-carousel">
      {items.map((it,idx)=>(
        <div key={idx} className="story">
          <div className="story-circle">{it.charAt(0).toUpperCase()}</div>
          <div className="story-name">{it}</div>
        </div>
      ))}
    </div>
  )
}
