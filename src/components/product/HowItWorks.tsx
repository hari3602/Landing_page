export default function HowItWorks() {
  const steps = [
    {
      title: "Describe your business",
      desc: "Explain what you’re building, who it’s for, and the vibe you want."
    },
    {
      title: "Generate names",
      desc: "NymForge creates unique, brand-ready name ideas."
    },
    {
      title: "Pick & launch",
      desc: "See available domains and move forward with confidence."
    }
  ];

  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {steps.map(step => (
          <div key={step.title}>
            <h3 className="font-medium">{step.title}</h3>
            <p className="mt-2 text-gray-600">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
