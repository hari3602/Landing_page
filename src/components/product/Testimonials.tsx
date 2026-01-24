export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        <blockquote>
          “NymForge helped us lock a name and domain in under 30 minutes.”
          <span className="block mt-2 text-sm text-gray-600">
            — Indie SaaS Founder
          </span>
        </blockquote>

        <blockquote>
          “Every name we brainstormed was taken. This finally worked.”
          <span className="block mt-2 text-sm text-gray-600">
            — Startup Founder
          </span>
        </blockquote>
      </div>
    </section>
  );
}
