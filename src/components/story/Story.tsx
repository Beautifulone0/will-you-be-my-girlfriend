import { motion } from "framer-motion";
import ScrapbookPage from "./ScrapbookPage";
import { loveStory } from "../../data/ourstory";
import VideoGallery from "./VideoGallery";

export default function Story() {
  return (
    <section
      id="story"
      className="relative overflow-hidden  py-32"
    >
      {/* Decorative background blur */}
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-rose-200/20 blur-3xl" />

      <div className="absolute right-0 bottom-20 h-72 w-72 rounded-full bg-pink-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="mb-24 text-center"
        >
          <p className="heading text-sm uppercase tracking-[0.4em] text-rose-500">
            Our Story
          </p>

          <h2 className="heading mt-6 text-5xl font-bold text-slate-800 md:text-7xl">
            Every Memory
            <br />
            Tells A Story
          </h2>

          <p className="body-text mx-auto mt-8 max-w-2xl text-lg leading-9 text-slate-600">
            Every smile, every adventure and every little moment
            has brought us here.
            Thank you for making ordinary days feel extraordinary.
          </p>
        </motion.div>

        {/* Story Pages */}

        <div className="space-y-32">
          {loveStory.memories.map((memory, index) => (
            <ScrapbookPage
              key={index}
              memory={memory}
              reverse={index % 2 === 1}
            />
          ))}
        </div>
        <VideoGallery />

      </div>
    </section>
  );
}