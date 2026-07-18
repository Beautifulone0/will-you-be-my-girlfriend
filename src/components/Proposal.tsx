import { motion } from "framer-motion";
import { useState } from "react";

interface ProposalProps {
  onAccept: () => void;
}

export default function Proposal({ onAccept }: ProposalProps) {
  const [showMaybe, setShowMaybe] = useState(false);

  const [noPosition, setNoPosition] = useState({
    x: 0,
    y: 0,
  });

  const moveNoButton = () => {
    const x = Math.random() * 250 - 125;
    const y = Math.random() * 150 - 75;

    setNoPosition({ x, y });
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center px-6">

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        className="text-center"
      >
        <h1 className="heading text-6xl font-bold text-slate-800 md:text-8xl">
          Priscillia...
        </h1>

        <p className="body-text mt-10 text-3xl text-slate-600">
          Will You Be My Girlfriend?
        </p>

        <div className="relative mt-16 flex flex-wrap justify-center gap-6">

          {/* YES */}
          <button
            onClick={onAccept}
            className="rounded-full bg-rose-500 px-10 py-4 text-lg font-semibold text-white transition hover:scale-105"
          >
            YES, I'd Love To! ❤️
          </button>

          {/* MAYBE */}
          <button
            onClick={() => setShowMaybe(true)}
            className="rounded-full border border-slate-300 px-10 py-4 text-lg transition hover:bg-slate-100"
          >
            Need More Time
          </button>

          {/* NO */}
          <motion.button
            animate={noPosition}
            transition={{ type: "spring", stiffness: 250 }}
            onMouseEnter={moveNoButton}
            onClick={moveNoButton}
            className="rounded-full bg-slate-700 px-10 py-4 text-lg font-semibold text-white"
          >
            NO
          </motion.button>

        </div>

        {/* Maybe Modal */}

        {showMaybe && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

            <motion.div
              initial={{ scale: .7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mx-6 max-w-md rounded-3xl bg-white p-10 text-center shadow-2xl"
            >
              <h2 className="heading text-4xl text-rose-500">
                That's Okay ❤️
              </h2>

              <p className="body-text mt-6 leading-8 text-slate-600">
                I understand. Take all the time you need.
                No matter how long it takes,
                I'll still cherish every moment we've shared.
              </p>

              <button
                onClick={() => setShowMaybe(false)}
                className="mt-8 rounded-full bg-rose-500 px-8 py-3 text-white"
              >
                Thank You ❤️
              </button>

            </motion.div>

          </div>
        )}

      </motion.div>

    </section>
  );
}