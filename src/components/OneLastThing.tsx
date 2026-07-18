import { motion } from "framer-motion";

export default function OneLastThing() {
  return (
    <section className="flex min-h-screen items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-center"
      >
        <p className="body-text text-2xl text-slate-500">
          Before you leave...
        </p>

        <h2 className="heading mt-8 text-6xl font-bold text-slate-800">
          There's One Last Thing
          <br />
          I Need To Ask You...
        </h2>
      </motion.div>
    </section>
  );
}