export default function Hero() {
  return (
    <section className="py-24 px-6 text-center max-w-4xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
        Calm, focused micro-SaaS products that deliver ROI from day one.
      </h1>
      <p className="mt-6 text-gray-600 text-lg">
        We make your work seamless — built for clarity, speed, and long-term value.<br></br>
        Subscription softwares, for teams that value outcomes.
      </p>
      
      <div className="mt-10 flex justify-center gap-4">
        <button className="bg-black text-white px-6 py-3 rounded-md">
          View Products
        </button>
        <button className="border px-6 py-3 rounded-md">
          Subscribe for updates
        </button>
      </div>
    </section>
  );
}
