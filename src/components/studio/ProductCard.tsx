
type ProductCardProps = {
  name: string
  outcome: string
  image: string
  href: string
}

export default function ProductCard({
  name,
  outcome,
  image,
  href,
}: ProductCardProps) {
  return (
    <article
      className="
        group/article relative w-full rounded-xl overflow-hidden
        md:group-hover:[&:not(:hover)]:w-[20%]
        transition-all duration-300
        ease-[cubic-bezier(.5,.85,.25,1.15)]
        before:absolute before:inset-x-0 before:bottom-0 before:h-1/3
        before:bg-gradient-to-t before:from-black/60
        before:transition-opacity md:before:opacity-0
        md:hover:before:opacity-100
        after:absolute after:inset-0 after:bg-white/30
        after:backdrop-blur after:opacity-0
        md:group-hover:[&:not(:hover)]:after:opacity-100
      "
    >
      {/* Overlay Content */}
      <a
        href={href}
        className="absolute inset-0 z-10 flex flex-col justify-end p-6 md:p-8 text-white"
      >
        <div
          className="
            opacity-0 translate-y-2
            group-hover/article:opacity-100
            group-hover/article:translate-y-0
            transition-all duration-300 delay-200
          "
        >
          <h3 className="text-xl font-semibold">{name}</h3>
          <p className="mt-2 text-sm text-white/90 max-w-xs">
            {outcome}
          </p>

          <span className="inline-block mt-4 text-sm font-medium underline underline-offset-4">
            View product →
          </span>
        </div>
      </a>

      {/* Background Image */}
      <img
        src={image}
        alt={name}
        className="h-72 md:h-[480px] w-full object-cover"
      />
    </article>
  )
}
