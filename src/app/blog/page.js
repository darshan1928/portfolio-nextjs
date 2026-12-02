
import {
  ArrowUpRightIcon,
  PencilSquareIcon,
} from "@heroicons/react/24/outline";

export const metadata = {
  title: "Blog | Thoughts & Perspectives",
  description:
    "My thoughts on software development, AI, technology, and the changing developer job market.",
};

const blogs = [
  {
    id: 1,
    category: "Career & Industry",
    date: "Coming Soon",
    title: "The Job Search Struggle: Finding a Developer Job in Today's Market",
    description:
      "Why has finding a software developer job become so difficult? Exploring hiring freezes, increased competition, unrealistic expectations, and the challenges developers face in today's job market.",
    status: "Coming Soon",
  },
  {
    id: 2,
    category: "Artificial Intelligence",
    date: "Coming Soon",
    title: "AI Is Making Development Faster. But Is It Making Developers Cheaper?",
    description:
      "Companies are adopting AI to accelerate development and reduce operational costs. Is this technological shift creating better opportunities, or becoming another reason to cut developer hiring?",
    status: "Coming Soon",
  },
  {
    id: 3,
    category: "Software Development",
    date: "Coming Soon",
    title: "The Changing Role of Software Developers in the AI Era",
    description:
      "From writing code to reviewing AI-generated solutions, the expectations of software engineers are changing. What skills will actually matter in the coming years?",
    status: "Coming Soon",
  },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen w-full px-6 py-16">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-14">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-gray-500">
            My Journal
          </p>

          <h1 className="text-4xl font-bold text-white md:text-5xl">
            Thoughts & Perspectives.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-400">
            Writing about technology, software development, AI,
            career experiences, and the changes shaping the
            developer ecosystem.
          </p>
        </div>

        {/* Blog Cards */}
        <div className="space-y-6">
          {blogs.map((blog) => (
            <article
              key={blog.id}
              className="group rounded-xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:border-white/25 hover:bg-white/[0.04] md:p-8"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-medium uppercase tracking-wider text-gray-400">
                  {blog.category}
                </span>

                <span className="text-xs text-gray-500">
                  {blog.date}
                </span>
              </div>

              <h2 className="max-w-3xl text-xl font-semibold leading-snug text-white transition-colors group-hover:text-gray-300 md:text-2xl">
                {blog.title}
              </h2>

              <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-400 md:text-base">
                {blog.description}
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-xs text-gray-500">
                  Article in progress
                </span>

                <PencilSquareIcon className="h-5 w-5 text-gray-500" />
              </div>
            </article>
          ))}
        </div>

        {/* Footer message */}
        <div className="mt-16 border-t border-white/10 pt-8">
          <p className="text-sm leading-7 text-gray-500">
            Not just about writing code. Sharing thoughts,
            questioning trends, and exploring What&apos;s changing
            in the world of technology.
          </p>
        </div>

      </div>
    </main>
  );
}
