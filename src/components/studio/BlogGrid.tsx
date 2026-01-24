import BlogPreview from "./BlogPreview"

const blogPosts = [
  {
    title: "How We Built a Micro-SaaS in 14 Days",
    excerpt: "Discover the journey of creating a successful micro-SaaS from scratch in just two weeks.",
    image: "/products/blog-1.jpeg",
    category: "Article",
    date: "Jan 2026",
    author: "Team",
  },
  {
    title: "5 Lessons from Launching to 1000 Users",
    excerpt: "What we learned growing from zero to a thousand users in the first month.",
    image: "/products/blog-2.jpeg",
    category: "Case Study",
    date: "Dec 2025",
    author: "Sarah",
  },
  {
    title: "SaaS Pricing Strategies That Work",
    excerpt: "Testing different pricing models and what we found works best.",
    image: "/products/blog-3.jpeg",
    category: "Guide",
    date: "Nov 2025",
    author: "John",
  },
  {
    title: "Top 10 Tools for SaaS Founders in 2026",
    excerpt: "A curated list of essential tools to help SaaS founders build and grow their products.",
    image: "/products/blog-4.jpeg",
    category: "List",
    date: "Oct 2025",
  },
  {
    title: "Building User Trust in SaaS Products",
    excerpt: "Strategies and best practices for establishing and maintaining user trust.",
    image: "/products/blog-5.jpeg",
    category: "Article",
    date: "Sep 2025",
  },
  {
    title: "The Future of SaaS: Trends to Watch",
    excerpt: "Emerging trends that will shape the SaaS industry in the coming years.",
    image: "/products/blog-6.jpeg",
    category: "Analysis",
    date: "Aug 2025",
  }
]

export default function BlogGrid() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-semibold tracking-tight">
          Latest Articles
        </h2>
        <p className="mt-4 text-gray-600">
          Insights and stories from our journey building products.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <BlogPreview key={post.title} {...post} />
        ))}
      </div>
    </section>
  )
}