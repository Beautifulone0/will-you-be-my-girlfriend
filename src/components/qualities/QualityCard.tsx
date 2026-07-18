import { motion } from "framer-motion";
import { useState } from "react";

interface Props {
  quality: {
    title: string;
    icon: string;
    description: string;
  };
}

export default function QualityCard({ quality }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      layout
      whileHover={{
        y: -8,
      }}
      transition={{
        duration: 0.3,
      }}
      onClick={() => setOpen(!open)}
      className="cursor-pointer rounded-3xl border border-rose-100 bg-rose/20 p-8 shadow-xl backdrop-blur-lg"
    >
      <motion.div layout className="text-center">

        <div className="mb-5 text-5xl">
          {quality.icon}
        </div>

        <h3 className="text-2xl font-semibold text-slate-800">
          {quality.title}
        </h3>

        {open && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0 }}
            className="mt-6 leading-8 text-slate-600"
          >
            {quality.description}
          </motion.p>
        )}

      </motion.div>
    </motion.div>
  );
}