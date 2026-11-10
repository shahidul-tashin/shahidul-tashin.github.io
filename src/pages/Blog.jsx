import { Link } from 'react-router-dom'
import { posts } from '../data/posts.js'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

export default function Blog() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-8 max-w-content mx-auto">
      <span className="eyebrow">Writing</span>
      <h1>Notes on genetics, AI, and the space between</h1>
      <p className="max-w-[55ch] mb-12">
        Reflections on moving from biology into computer science, and on
        building AI that clinicians can actually trust.
      </p>

      <div className="border-t border-line">
        {posts.map((post) => (
          <Link to={`/blog/${post.slug}`} className="post-row" key={post.slug}>
            <span className="post-date">{formatDate(post.date)}</span>
            <div>
              <h2 className="post-title">{post.title}</h2>
              <p>{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
