export default function Pricing() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-3 gap-8">
        {["Starter", "Pro", "Team"].map(plan => (
          <div key={plan} className={`border rounded-xl p-8 ${plan === "Pro" && "border-black"}`}>
            <h3 className="font-semibold text-lg">{plan}</h3>
            <p className="mt-4 text-3xl">$29</p>
            <button className="mt-6 w-full bg-black text-white py-3 rounded-md">
              Subscribe
            </button>
          </div>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-gray-600">
        Cancel anytime · 14-day money-back guarantee
      </p>
    </section>
  );
}
