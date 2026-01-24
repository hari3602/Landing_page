export default function ProductHero() {
  return (
    <section className="pt-28 pb-24 px-6 text-center max-w-4xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
        Find a brandable business name with an available domain — instantly
      </h1>

      <p className="mt-6 text-lg text-gray-600">
        Describe your idea in plain English. NymForge generates unique,
        startup-ready names and checks domain availability in real time.
      </p>

      <div className="mt-10 flex justify-center gap-4">
        <button className="bg-black text-white px-8 py-3 rounded-md">
          Start Subscription
        </button>
        <button className="border px-8 py-3 rounded-md">
          Watch Demo
        </button>
      </div>

      <p className="mt-4 text-sm text-gray-500">
        14-day money-back guarantee · Cancel anytime
      </p>
    </section>
  );
}
