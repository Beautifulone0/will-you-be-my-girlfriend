import { motion } from "framer-motion";

interface EnvelopeProps {
  isOpen: boolean;
}

export default function Envelope({ isOpen }: EnvelopeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{ duration: 0.8 }}
      className="relative mx-auto flex h-[320px] w-[340px] items-center justify-center"
    >
      {/* Floating */}
      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative"
      >
        {/* Letter */}

        <motion.div
          initial={{
            y: 60,
            scale: 0.95,
          }}
          animate={{
            y: isOpen ? -110 : 60,
            scale: isOpen ? 1 : 0.95,
          }}
          transition={{
            delay: 0.6,
            duration: 0.8,
            ease: "easeOut",
          }}
          className="absolute left-1/2 top-6 z-0 h-56 w-64 -translate-x-1/2 rounded-lg bg-[#fffdf9] shadow-xl"
        >
          <div className="p-6">
            <div className="mb-4 h-2 w-24 rounded-full bg-rose-300"></div>

            <div className="mb-3 h-2 rounded-full bg-slate-200"></div>

            <div className="mb-3 h-2 w-5/6 rounded-full bg-slate-200"></div>

            <div className="mb-3 h-2 w-3/4 rounded-full bg-slate-200"></div>

            <div className="mb-3 h-2 rounded-full bg-slate-200"></div>

            <div className="mt-8 h-2 w-20 rounded-full bg-rose-200"></div>
          </div>
        </motion.div>

        {/* Envelope Body */}

        <div className="relative h-48 w-80 overflow-hidden rounded-b-2xl rounded-t-md bg-gradient-to-br from-rose-100 via-rose-200 to-rose-300 shadow-2xl">

          {/* Left Fold */}

          <div
            className="absolute left-0 top-0 h-full w-1/2 bg-rose-200"
            style={{
              clipPath: "polygon(0 0,100% 50%,0 100%)",
            }}
          />

          {/* Right Fold */}

          <div
            className="absolute right-0 top-0 h-full w-1/2 bg-rose-300"
            style={{
              clipPath: "polygon(100% 0,0 50%,100% 100%)",
            }}
          />

          {/* Bottom */}

          <div
            className="absolute bottom-0 h-1/2 w-full bg-rose-400"
            style={{
              clipPath: "polygon(50% 0,100% 100%,0 100%)",
            }}
          />
        </div>

        {/* Flap */}

        <motion.div
          animate={{
            rotateX: isOpen ? -180 : 0,
          }}
          transition={{
            duration: 0.8,
          }}
          style={{
            transformOrigin: "top",
            transformPerspective: 1000,
          }}
          className="absolute left-0 top-0 h-24 w-80 origin-top"
        >
          <div
            className="h-full w-full bg-rose-300"
            style={{
              clipPath: "polygon(0 0,100% 0,50% 100%)",
            }}
          />
        </motion.div>

        {/* Wax Seal */}

        <motion.div
          animate={{
            opacity: isOpen ? 0 : 1,
            scale: isOpen ? 0 : 1,
          }}
          transition={{
            duration: 0.3,
          }}
          className="absolute left-1/2 top-[95px] z-30 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-rose-600 shadow-lg"
        >
          ❤️
        </motion.div>

        {/* Glow */}

        <motion.div
          animate={{
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
          className="absolute inset-0 -z-10 rounded-full bg-rose-300 blur-3xl"
        />
      </motion.div>
    </motion.div>
  );
}