export default function Benefits() {
  const benefits = [
    {
      title: "AI-Powered Naming",
      desc: "Context-aware name generation based on your business description."
    },
    {
      title: "Real-Time Domain Checks",
      desc: "Instantly see which names have available domains."
    },
    {
      title: "Brandable Results",
      desc: "Names designed to sound like real startups — not keywords."
    },
    {
      title: "Fast Iteration",
      desc: "Refine ideas and regenerate names without losing momentum."
    }
  ];

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-semibold text-center">
        Built for founders who value clarity
      </h2>

      <div className="mt-16 grid md:grid-cols-2 gap-10">
        {benefits.map(b => (
          <div key={b.title} className="border rounded-xl p-6">
            <h3 className="font-medium">{b.title}</h3>
            <p className="mt-2 text-gray-600">{b.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
