export default function Pricing() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-semibold text-center">
        Simple pricing for serious builders
      </h2>

      <div className="mt-16 grid md:grid-cols-3 gap-8">
        {[
          { name: "Starter", price: "$19" },
          { name: "Pro", price: "$39", highlight: true },
          { name: "Team", price: "$79" }
        ].map(plan => (
          <div
            key={plan.name}
            className={`border rounded-xl p-8 ${
              plan.highlight ? "border-black" : ""
            }`}
          >
            <h3 className="font-medium">{plan.name}</h3>
            <p className="mt-4 text-3xl font-semibold">{plan.price}/mo</p>

            <button className="mt-6 w-full bg-black text-white py-3 rounded-md">
              Subscribe
            </button>
          </div>
        ))}
      </div>

      <p className="mt-6 text-center text-sm text-gray-600">
        14-day money-back guarantee · Cancel anytime
      </p>
    </section>
  );
}
