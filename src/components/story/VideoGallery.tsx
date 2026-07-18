import { motion } from "framer-motion";
import { loveStory } from "../../data/ourstory";

export default function VideoGallery() {
  return (
    <section className="relative py-28">
      <div className=" md:mx-auto max-w-7xl md:px-6">
        {/* Heading */}

        <motion.p
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="heading mb-10 text-center uppercase tracking-[0.3em] text-rose-500"
        >
          Video Memories
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="heading text-center text-5xl md:text-6xl text-slate-800"
        >
          Relive Our Favorite Moments
        </motion.h2>

        <p className="body-text mx-auto mt-6 max-w-3xl text-center text-lg text-slate-500">
          Some memories deserve more than a picture—they deserve to be replayed.
        </p>

        {/* Videos */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {loveStory.vmemories.map((memory, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{
                y: -8,
              }}
              className="overflow-hidden rounded-3xl bg-white shadow-xl"
            >
              <video
                controls
                playsInline
                preload="metadata"
                className="h-72 w-full bg-black object-cover"
              >
                <source src={memory.video} type="video/mp4" />
                Your browser does not support this video.
              </video>

              <div className="p-8">
                <h3 className="heading mt-3 text-3xl text-slate-800">
                  {memory.title}
                </h3>

                <p className="body-text mt-5 leading-8 text-slate-600">
                  {memory.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}