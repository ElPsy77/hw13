import PostList from './components/PostList'
import { posts } from './data'
import './App.css'

function App() {
  return (
    <main className="app">
      <h1>Mini Postagram</h1>
      <p className="subtitle">Простая лента постов на React</p>
      <PostList posts={posts} />
    </main>
  )
}

export default App
