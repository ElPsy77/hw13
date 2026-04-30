import { useState } from 'react'
import { FaHeart } from 'react-icons/fa'

function PostItem({ post }) {
  const [liked, setLiked] = useState(false)

  return (
    <article className="post-card">
      <header className="post-header">
        <img className="avatar" src={post.profilePicture} alt={post.author} />
        <p>@{post.author}</p>
      </header>

      <img className="post-image" src={post.imageUrl} alt={post.author} />
      <p className="post-text">{post.text}</p>

      <div className="post-footer">
        <button
          type="button"
          className={`like-btn ${liked ? 'active' : ''}`}
          onClick={() => setLiked((prev) => !prev)}
        >
          <FaHeart /> {liked ? 'Liked' : 'Like'}
        </button>

        <div className="tags">
          {post.tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>
      </div>
    </article>
  )
}

export default PostItem
