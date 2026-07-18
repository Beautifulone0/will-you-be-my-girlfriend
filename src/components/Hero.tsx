import { motion } from "framer-motion";
import { FaArrowDown } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative z-10 flex min-h-screen items-center justify-center px-6 my-20">
      <div className="mx-auto max-w-3xl text-center">
        {/* Greeting */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="heading mb-4 text-lg font-medium tracking-wide text-rose-500 md:text-3xl"
        >
          Dear, Priscillia ❤️
        </motion.p>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="heading text-4xl font-bold leading-tight text-slate-800 sm:text-5xl md:text-6xl"
        >
          Every beautiful story
          <br />
          begins with a simple hello.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="body-text mx-auto mt-8 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg md:text-xl"
        >
          I never imagined one conversation could become my favorite
          memory... but somehow, every moment with you made my world a
          little brighter.
        </motion.p>

        {/* Button */}
        <motion.a
          href="#memories"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-rose-500 px-8 py-4 text-white body-text shadow-xl transition hover:bg-rose-600"
        >
          Begin Our Story
        </motion.a>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{
            repeat: Infinity,
            duration: 1.8,
          }}
          className="mt-5 flex flex-col items-center text-rose-400"
        >
          <span className="body-text mb-2 text-sm tracking-widest uppercase">
            Scroll
          </span>

          <FaArrowDown />
        </motion.div>
      </div>
    </section>
  );
}