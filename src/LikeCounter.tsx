import { useState } from 'react';

export const LikeCounter = () => {
  const [likes, setLikes] = useState(0);

  const handleLike = () => {
    setLikes(likes + 1);
  };

  return (
    <div>
      <button type="button" onClick={handleLike}>
        ❤️ Like
      </button>

      <span>{likes}</span>
    </div>
  );
};
