import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";
import { IoHeart } from "react-icons/io5";
import { PiHeartFill } from "react-icons/pi";

const hearts = Array.from({ length: 25 });

const icons = [FaHeart, IoHeart, PiHeartFill];

const colors = [
  "text-rose-900/30",
  "text-pink-600/40",
  "text-rose-900/60",
  "text-pink-600/80",
];

export default function FloatingHearts() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {hearts.map((_, index) => {
        const HeartIcon =
          icons[Math.floor(Math.random() * icons.length)];

        const color =
          colors[Math.floor(Math.random() * colors.length)];

        const size = 12 + Math.random() * 20;

        const left = Math.random() * 100;

        const duration = 10 + Math.random() * 10;

        const delay = Math.random() * 8;

        return (
          <motion.div
            key={index}
            className={`absolute ${color}`}
            style={{
              left: `${left}%`,
              bottom: "-10%",
            }}
            initial={{
              y: 0,
              opacity: 0,
              rotate: -20,
            }}
            animate={{
              y: "-120vh",
              opacity: [0, 0.5, 0.4, 0],
              x: [0, 20, -15, 10, -10],
              rotate: [-20, 20, -10, 10],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <HeartIcon size={size} />
          </motion.div>
        );
      })}
    </div>
  );
}