export default function ProductCard({ name, outcome }: any) {
  return (
    <div className="border rounded-xl p-6 hover:border-black transition">
      <h3 className="font-semibold text-lg">{name}</h3>
      <p className="mt-2 text-gray-600">{outcome}</p>
      <button className="mt-6 text-sm font-medium">
        View product →
      </button>
    </div>
  );
}
