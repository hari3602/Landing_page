export default function FAQ() {
  const faqs = [
    "Can I cancel anytime?",
    "Do you offer refunds?",
    "Is this a one-time payment?"
  ];

  return (
    <section className="py-24 px-6 max-w-4xl mx-auto">
      {faqs.map(q => (
        <details key={q} className="border-b py-4">
          <summary className="font-medium cursor-pointer">{q}</summary>
          <p className="mt-2 text-gray-600">
            Yes. We keep it simple and transparent.
          </p>
        </details>
      ))}
    </section>
  );
}
