import { travelPosts } from "../data/travel";
import Reveal from "../components/Reveal";
import { accentAt } from "../data/accents";

function formatDate(value) {
  const [year, month] = value.split("-");
  const date = new Date(Number(year), Number(month) - 1);
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long" });
}

export default function Travel() {
  return (
    <div className="max-w-5xl px-4 pt-12 pb-24 mx-auto sm:px-6 sm:pt-16">
      <p className="roi-tag text-primary">06 // travel</p>
      <h1 className="mt-3 text-3xl font-semibold font-display sm:text-4xl">
        List of my visited countries
      </h1>
      <p className="max-w-2xl mt-3 text-base-content/75">
        A running record of trips outside the lab and the classroom.         <code className="font-mono text-xs text-secondary">
          {/* src/data/travel.js */}
        </code>{" "}
        {/* to add your own. */}
      </p>

      <section className="grid gap-6 mt-10 sm:grid-cols-2 lg:grid-cols-3">
        {travelPosts.map((post, i) => {
          const a = accentAt(i);
          return (
            <Reveal key={post.id} delay={i * 0.08}>
              <article
                className={`group flex h-full flex-col overflow-hidden rounded-xl border border-base-300/60 bg-base-200/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${a.border}`}
              >
                <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-base-300/40">
                  {post.image ? (
                    <img
                      src={post.image}
                      alt={post.title}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <span className="font-mono text-[0.65rem] uppercase tracking-wide text-base-content/40">
                      Add photo
                    </span>
                  )}
                </div>
                <div className="flex flex-col flex-1 p-5">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((t) => (
                      <span
                        key={t}
                        className={`badge badge-outline badge-xs font-mono ${a.border} ${a.text}`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <h2 className="mt-3 text-base font-semibold font-display">
                    {post.title}
                  </h2>
                  <p className="mt-1 font-mono text-[0.65rem] text-base-content/50">
                    {post.location} · {formatDate(post.date)}
                  </p>
                  <p className="flex-1 mt-3 text-sm leading-relaxed text-base-content/75">
                    {post.excerpt}
                  </p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </section>
    </div>
  );
}
