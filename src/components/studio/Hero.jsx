// export default function Hero() {
//   return (
//     <section className="py-24 px-6 text-center max-w-4xl mx-auto">
//       <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
//         Calm, focused micro-SaaS products that deliver ROI from day one.
//       </h1>
//       <p className="mt-6 text-gray-600 text-lg">
//         We make your work seamless — built for clarity, speed, and long-term value.<br></br>
//         Subscription softwares, for teams that value outcomes.
//       </p>
      
//       <div className="mt-10 flex justify-center gap-4">
//         <button className="bg-black text-white px-6 py-3 rounded-md">
//           View Products
//         </button>
//         <button className="border px-6 py-3 rounded-md">
//           Subscribe for updates
//         </button>
//       </div>
//     </section>
//   );
// }


import React from "react";
import { motion } from "framer-motion";

const transition = { duration: 1, ease: [0.25, 0.1, 0.25, 1] };

const variants = {
  hidden: { filter: "blur(10px)", y: 20, opacity: 0 },
  visible: { filter: "blur(0px)", y: 0, opacity: 1 },
};

const headingText =
  "Calm, focused micro-SaaS products that deliver ROI from day one.";

export default function Hero() {
  const words = headingText.split(" ");

  return (
    <section className="relative overflow-hidden bg-black"
    style={{
    minHeight: "100vh",
    paddingTop: "var(--header-height)",
  }}
    >
      {/* Radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_60%)]" />

      {/* Noise grain */}
      <div className="noise z-[1]" />

    <div className="relative z-10 flex min-h-[calc(100vh-var(--header-height))] items-center">
      <div className="w-full max-w-5xl mx-auto px-6 text-center">

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.04 }}
        >
          <h1 className="mb-6 text-4xl md:text-6xl font-semibold tracking-tight text-white">
            {words.map((word, i) => (
              <motion.span
                key={i}
                className="inline-block"
                variants={variants}
                transition={transition}
              >
                {word}{" "}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="mx-auto max-w-2xl text-lg text-zinc-400 mb-10"
            variants={variants}
            transition={transition}
          >
            We make your work seamless — built for clarity, speed, and long-term
            value.
            <br />
            Subscription software, for teams that value outcomes.
          </motion.p>

          <div className="flex justify-center gap-4">
            <motion.button
              variants={variants}
              transition={transition}
              className="rounded-lg bg-white px-6 py-3 text-sm font-medium text-zinc-900 hover:bg-zinc-200 transition"
            >
              View Products
            </motion.button>

            <motion.button
              variants={variants}
              transition={transition}
              className="rounded-lg border border-zinc-700 px-6 py-3 text-sm font-medium text-zinc-300 hover:bg-zinc-900 transition"
            >
              Subscribe for updates
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
    </section>
  );
}

