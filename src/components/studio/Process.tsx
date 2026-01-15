export default function Process() {
  return (
    <section className="py-24 px-6 max-w-5xl mx-auto">
      <div className="grid md:grid-cols-3 gap-8">
        {["Discover", "Build", "Ship"].map(step => (
          <div key={step}>
            <h3 className="font-semibold text-lg">{step}</h3>
            <p className="mt-2 text-gray-600">
              Focused execution with clear outcomes.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
