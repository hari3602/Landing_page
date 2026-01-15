import ProductCard from "./ProductCard";

export default function ProductGrid() {
  const products = [
    { name: "NameForge", outcome: "Generate brandable business names" },
    { name: "DomainScout", outcome: "Find available domains instantly" },
    { name: "LaunchCopy", outcome: "Write landing page copy fast" }
  ];

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-3 gap-8">
        {products.map(p => (
          <ProductCard key={p.name} {...p} />
        ))}
      </div>
    </section>
  );
}
