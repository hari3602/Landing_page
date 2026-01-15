export default function BlogPreview() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-3 gap-8">
        {[1,2,3].map(i => (
          <div key={i} className="border rounded-lg p-6">
            <h4 className="font-medium">How we validate SaaS ideas</h4>
            <p className="mt-2 text-sm text-gray-600">
              Lessons from shipping fast.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
