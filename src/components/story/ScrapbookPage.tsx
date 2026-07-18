import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";

interface Memory {
  title: string;
  date: string;
  image?: string;
  video?: string;
  description: string;
}

interface ScrapbookPageProps {
  memory: Memory;
  reverse?: boolean;
}

export default function ScrapbookPage({
  memory,
  reverse = false,
}: ScrapbookPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
      className={`grid items-center gap-12 lg:grid-cols-2 ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* IMAGE */}

      <motion.div
        whileHover={{
          rotate: 0,
          scale: 1.03,
        }}
        className="relative mx-auto w-full max-w-md"
      >
        {/* Tape */}

        <div className="absolute -left-5 top-4 h-8 w-24 -rotate-12 rounded bg-yellow-100/70 shadow-md"></div>

        <div className="absolute -right-5 top-4 h-8 w-24 rotate-12 rounded bg-yellow-100/70 shadow-md"></div>

        {/* Polaroid */}
          <div className="-rotate-2 rounded-md bg-white p-4 shadow-2xl transition duration-500">
            {memory.video ? (
              <video
                controls
                playsInline
                preload="metadata"
                className="h-[400px] w-full rounded object-cover bg-black"
              >
                <source src={memory.video} type="video/mp4" />
                Your browser does not support this video.
              </video>
            ) : (
              <img
                src={memory.image}
                alt={memory.title}
                className="h-[400px] w-full rounded object-cover"
              />
            )}

            <p className="heading mt-4 text-center text-xl italic text-slate-700">
              {memory.title}
            </p>
          </div>
        </motion.div>

      {/* TEXT */}

      <motion.div
        initial={{
          opacity: 0,
          x: reverse ? -50 : 50,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
        }}
        viewport={{ once: true }}
        transition={{
          delay: 0.2,
          duration: 0.8,
        }}
      >
        <div className="mb-4 flex items-center gap-2 text-rose-500">
          <FaHeart />

          <span className="body-text uppercase tracking-[0.3em] text-sm">
            {memory.date}
          </span>
        </div>

        <h2 className="heading mb-6 text-4xl font-bold text-slate-800 md:text-5xl">
          {memory.title}
        </h2>

        <p className="body-text text-lg leading-9 text-slate-600">
          {memory.description}
        </p>
      </motion.div>
    </motion.div>
  );
}
