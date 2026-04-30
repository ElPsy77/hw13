import PostItem from './PostItem'

function PostList({ posts }) {
  return (
    <section className="post-list">
      {posts.map((post) => (
        <PostItem key={post.id} post={post} />
      ))}
    </section>
  )
}

export default PostList
