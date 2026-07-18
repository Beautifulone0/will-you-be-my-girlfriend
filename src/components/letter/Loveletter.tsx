import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Envelope from "./Envelope";
import Typewriter from "./Typewriter";
import letter from "./letter";

const TypewriterAny = Typewriter as any;

export default function LoveLetter() {
  const ref = useRef(null);

  const inView = useInView(ref, {
    amount: 0.4,
    once: false,
  });

  const [openEnvelope, setOpenEnvelope] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!inView) {
      setOpenEnvelope(false);
      setShowLetter(false);
      setFinished(false);
      return;
    }

    const timer1 = setTimeout(() => {
      setOpenEnvelope(true);
    }, 700);

    const timer2 = setTimeout(() => {
      setShowLetter(true);
    }, 2200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [inView]);

  return (
    <section
      ref={ref}
      className="relative py-40 bg-[#FFF8F6]/40"
    >
      <div className="mx-auto max-w-4xl px-6">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mb-16 text-center text-5xl font-bold"
        >
          A Letter To You ❤️
        </motion.h2>

        {!showLetter && (
          <Envelope isOpen={openEnvelope} />
        )}

        {showLetter && (
          <motion.div
            initial={{
              opacity: 0,
              scale: .95,
              y: 30,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            transition={{
              duration: .8,
            }}
            className="rounded-2xl bg-[#fffdf9] p-10 shadow-2xl md:p-14"
          >
            <TypewriterAny
              text={letter}
              start={showLetter}
              onComplete={() => {
                setFinished(true);
              }}
            />

            {finished && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 2,
                  duration: .8,
                }}
                className="mt-14 text-center"
              >
                <p className="text-2xl text-slate-500">
                  But...
                </p>

                <h3 className="mt-4 text-5xl font-bold text-slate-800">
                  There's One More Thing...
                </h3>

                <button
                  onClick={() =>
                    document
                      .getElementById("proposal")
                      ?.scrollIntoView({
                        behavior: "smooth",
                      })
                  }
                  className="mt-10 rounded-full bg-rose-500 px-10 py-4 text-white transition hover:scale-105"
                >
                  Continue ❤️
                </button>
              </motion.div>
            )}
          </motion.div>
        )}

      </div>
    </section>
  );
}