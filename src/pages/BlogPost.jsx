import { useParams, Link } from 'react-router-dom'
import { getPostBySlug } from '../data/posts.js'
import NotFound from './NotFound.jsx'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)

  if (!post) return <NotFound />

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-8 max-w-content mx-auto">
      <Link to="/blog" className="eyebrow inline-block">← All writing</Link>
      <h1>{post.title}</h1>
      <p className="font-mono text-xs text-slate mb-10">{formatDate(post.date)}</p>

      <div className="post-body">
        {post.body.split('\n\n').map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </section>
  )
}
