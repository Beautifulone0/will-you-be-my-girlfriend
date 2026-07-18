import { motion } from "framer-motion";
import { quality } from "../../data/qualities";
import QualityCard from "./QualityCard";

export default function Qualities() {
  return (
    <section
      className="py-32 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="mb-24 text-center"
        >
          <p className="heading text-sm uppercase tracking-[0.4em] text-rose-500">
            Why You
          </p>

          <h2 className="heading mt-6 text-5xl font-bold text-slate-800 md:text-7xl">
            What I Love 
            <br />
            About You
          </h2>

          <p className="body-text mx-auto mt-8 max-w-2xl text-lg leading-9 text-slate-600">
            There are countless reasons why you mean so much to me. <br /> Here are just a few.
          </p>
        </motion.div>

        

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {quality.qualities.map((quality, index) => (
            <QualityCard
              key={index}
              quality={quality}
            />
          ))}
        </div>

      </div>
    </section>
  );
}