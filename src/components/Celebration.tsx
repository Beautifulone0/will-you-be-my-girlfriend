import { motion } from "framer-motion";

export default function Celebration() {
  return (
  <section
  id="celebration"
  className="flex min-h-screen items-center justify-center px-6"
>

      <motion.div
        initial={{ scale: 0.5 }}
        animate={{ scale: 1 }}
        className="text-center"
      >
        <div className="text-8xl">
          🎉❤️🥹
        </div>

        <h2 className="mt-10 text-6xl font-bold text-rose-500">
          You Said YES!
        </h2>

        <p className="mt-6 text-xl text-slate-600">
          You just made me the happiest man alive.
        </p>

        <p className="mt-4 text-slate-500">
          Here's to forever, together. ❤️
        </p>
      </motion.div>

    </section>
  );
}