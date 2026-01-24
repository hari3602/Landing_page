export default function FAQ() {
  const faqs = [
    {
      q: "Is this a one-time payment?",
      a: "No. NymForge is subscription-based to support continuous improvements."
    },
    {
      q: "Do you offer refunds?",
      a: "Yes. Full refund within 14 days."
    },
    {
      q: "Can I cancel anytime?",
      a: "Absolutely. No lock-ins."
    }
  ];

  return (
    <section className="py-24 px-6 max-w-4xl mx-auto">
      {faqs.map(f => (
        <details key={f.q} className="border-b py-4">
          <summary className="font-medium cursor-pointer">
            {f.q}
          </summary>
          <p className="mt-2 text-gray-600">{f.a}</p>
        </details>
      ))}
    </section>
  );
}
