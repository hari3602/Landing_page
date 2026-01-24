
import React from "react";

type BlogPreviewProps = {
  title: string;
  excerpt: string;
  image: string;
  category?: string;
  date?: string;
  author?: string;
};

export default function BlogPreview({
  title ,
  excerpt ,
  image ,
  category = "Article",
  date = "Jan 2026",
  author = "Team",
}: BlogPreviewProps) {
  return (
    <article
      className="
        group relative overflow-hidden rounded-2xl
        bg-neutral-900/60 backdrop-blur
        border border-white/10
        transition-all duration-300
        hover:-translate-y-1 hover:border-white/20
      "
    >
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="
            h-auto w-full object-cover
            transition-transform duration-500
            group-hover:scale-105
          "
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative space-y-3 p-5">
        {/* Meta */}
        <div className="flex items-center gap-3 text-xs text-white/60">
          <span className="rounded-full bg-white/10 px-2 py-0.5">
            {category}
          </span>
          <span>{date}</span>
        </div>

        {/* Title */}
        <h3
          className="
            text-lg font-semibold leading-snug
            text-white
            transition-colors
            group-hover:text-white/90
          "
        >
          {title}
        </h3>

        {/* Excerpt */}
        <p className="text-sm leading-relaxed text-white/70">
          {excerpt}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-white/50">
            By {author}
          </span>

          <span
            className="
              text-xs font-medium text-white
              opacity-0 translate-x-2
              transition-all duration-300
              group-hover:opacity-100 group-hover:translate-x-0
            "
          >
            Read →
          </span>
        </div>
      </div>
    </article>
  );
}
