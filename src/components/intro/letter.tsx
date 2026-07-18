import { motion } from "framer-motion";

interface LetterProps {
  herName: string;
}

export default function Letter({ herName }: LetterProps) {
  return (
    <motion.div
      initial={{
        y: 120,
        opacity: 0,
        scale: 0.9,
      }}
      animate={{
        y: 0,
        opacity: 1,
        scale: 1,
      }}
      transition={{
        duration: 1,
        ease: "easeOut",
      }}
      className="absolute w-[90%] max-w-xl rounded-3xl bg-white p-10 shadow-2xl"
    >
      <p className="heading text-sm uppercase tracking-[0.4em] text-rose-500">
        For Someone Special
      </p>

      <h1 className="heading mt-6 text-5xl font-bold text-slate-800">
        Dear {herName},
      </h1>

      <p className="body-text mt-8 text-lg leading-9 text-slate-600">
        Before I ask you an important question...
      </p>

      <p className="body-text mt-6 text-lg leading-9 text-slate-600">
        I want to take you on a little journey.
      </p>
    </motion.div>
  );
}