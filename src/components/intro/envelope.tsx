import { FaHeart } from "react-icons/fa";
import { motion } from "framer-motion";

interface EnvelopeProps {
  onOpen: () => void;
}

export default function Envelope({ onOpen }: EnvelopeProps) {
  return (
    <motion.button
      onClick={onOpen}
      whileHover={{
        y: -8,
        scale: 1.03,
      }}
      whileTap={{
        scale: 0.97,
      }}
      className="group relative cursor-pointer"
    >
      {/* Envelope Body */}
      <div className="relative h-64 w-80 rounded-2xl bg-white shadow-2xl">
        {/* Top Flap */}
        <div className="absolute left-0 top-0 h-0 w-0 border-l-[160px] border-r-[160px] border-t-[100px] border-l-transparent border-r-transparent border-t-rose-200" />

        {/* Bottom Fold */}
        <div className="absolute bottom-0 h-0 w-0 border-b-[120px] border-l-[160px] border-r-[160px] border-b-rose-100 border-l-transparent border-r-transparent" />

        {/* Heart Seal */}
        <div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-rose-500 shadow-lg transition group-hover:scale-110">
          <FaHeart className="text-xl text-white" />
        </div>
      </div>

      {/* Hint */}
      <motion.p
        animate={{
          opacity: [0.6, 1, 0.6],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="heading mt-8 text-center text-sm tracking-[0.3em] uppercase text-rose-500"
      >
        Tap to Open
      </motion.p>
    </motion.button>
  );
}