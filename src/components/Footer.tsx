import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 border-t border-rose-100 bg-pink-500/30 py-12 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-6 text-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
        >
          <h3 className="heading text-3xl text-rose-500">
            Thank You ❤️
          </h3>

          <p className="body-text mt-4 max-w-2xl text-slate-600 leading-8">
            Every line of this website was made with love,
            hoping it brings a smile to your face and reminds you
            how incredibly special you are.
          </p>
        </motion.div>

        <div className="my-8 h-px w-40 bg-rose-200"><hr className="text-rose-800 w-full"/></div>

        <p className="body-text mt-8 text-sm text-slate-500">
          © {year} Made with{" "}
          <FaHeart className="mx-1 inline text-rose-500" />
          for Priscillia.
        </p>

        <p className="body-text mt-3 text-sm text-slate-400">
          Designed & Developed by{" "}
          <span className="font-semibold text-rose-500">
            FKOCodes
          </span>
        </p>

      </div>
    </footer>
  );
}