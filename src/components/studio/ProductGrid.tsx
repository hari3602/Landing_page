
import ProductCard from "./ProductCard"

const products = [
  {
    name: "NYM Fordge",
    outcome: "Generate brand-ready business names with available domains in seconds.",
    image: "/products/name-generator.jpeg",
    href: "/products/name-generator",
  },
  {
    name: "SEO Content Analyzer",
    outcome: "Find ranking gaps and optimize content for measurable traffic growth.",
    image: "/products/seo-analyzer.jpeg",
    href: "/products/seo-analyzer",
  },
  {
    name: "Landing Page Copy AI",
    outcome: "High-converting landing page copy tailored to your audience.",
    image: "/products/copy-ai.jpeg",
    href: "/products/copy-ai",
  },
  {
    name: "Productivity Dashboard",
    outcome: "Track and improve your daily productivity with actionable insights.",
    image: "/products/productivity-dashboard.jpeg",
    href: "/products/productivity-dashboard",
  },
  {
    name: "Customer Feedback Tool",
    outcome: "Collect and analyze customer feedback to enhance your product.",
    image: "/products/feedback-tool.jpeg",
    href: "/products/feedback-tool",
  },
  {
    name: "Social Media Scheduler",
    outcome: "Plan and schedule your social media posts effortlessly.",
    image: "/products/social-scheduler.jpeg",
    href: "/products/social-scheduler",
  },
  {
    name: "Email Campaign Optimizer",
    outcome: "Boost your email open rates and conversions with AI-driven suggestions.",
    image: "/products/email-optimizer.jpeg",
    href: "/products/email-optimizer",
  },

]

export default function ProductGrid() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-semibold tracking-tight">
          Our Products
        </h2>
        <p className="mt-4 text-gray-600">
          Outcome-focused SaaS tools, built to compound value over time.
        </p>
      </div>

      <div className="group flex max-md:flex-col gap-2 justify-center">
        {products.map((product) => (
          <ProductCard key={product.name} {...product} />
        ))}
      </div>
    </section>
  )
}
