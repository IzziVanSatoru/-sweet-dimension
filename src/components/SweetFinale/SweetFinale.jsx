import React from "react";
import { motion } from "framer-motion";

const SweetFinale = () => {
  return (
    <section
      id="sweet-finale"
      className="relative flex flex-col items-center justify-start min-h-screen overflow-hidden bg-[var(--dark-cocoa)] text-[var(--cream-white)] pt-24 pb-16 px-4"
    >
      {/* BACKGROUND ANIMATION */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-[var(--dark-cocoa)] via-[var(--galaxy-purple)] to-[var(--holo-blue)] opacity-70"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Floating Particles */}
      <motion.div className="absolute inset-0 overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-[var(--gold-accent)] opacity-60 blur-[1px]"
            style={{
              width: `${Math.random() * 6 + 3}px`,
              height: `${Math.random() * 6 + 3}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: ["0%", "-40%"],
              opacity: [0.6, 0.2, 0],
              scale: [1, 0.5, 0.2],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              delay: Math.random() * 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>

      {/* TALENT SHOWCASE */}
      <motion.div
        className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 mt-12 md:mt-24"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        {[
          { name: "Moona Hoshinova", color: "var(--holo-blue)" },
          { name: "Ayunda Risu", color: "var(--strawberry-pink)" },
          { name: "Airani Iofi", color: "var(--gold-accent)" },
        ].map((talent, i) => (
          <motion.div
            key={i}
            className="relative w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 bg-[var(--white-mist-overlay)] rounded-full flex items-center justify-center text-center font-semibold backdrop-blur-md shadow-[0_0_25px_rgba(255,255,255,0.3)]"
            animate={{
              scale: [1, 1.05, 1],
              rotateY: [0, 10, 0],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              color: talent.color,
              border: `2px solid ${talent.color}`,
            }}
          >
            {talent.name}
          </motion.div>
        ))}
      </motion.div>

      {/* TEXT SECTION */}
      <motion.div
        className="relative z-10 mt-16 md:mt-24 text-center space-y-5 md:space-y-6 max-w-lg"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 1 }}
      >
        <motion.p
          className="text-lg sm:text-xl md:text-2xl text-[var(--b6ffff)] drop-shadow-[0_0_10px_var(--soft-cyan)]"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          Terima kasih telah mengunjungi Sweet Dimension.
        </motion.p>
        <motion.p
          className="text-base sm:text-lg md:text-xl text-[var(--lavender-light)] italic leading-relaxed"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          Sebuah dunia manis antara realitas dan imajinasi.
        </motion.p>
      </motion.div>

      {/* LOGO */}
      <motion.div
        className="relative z-10 mt-12 md:mt-16 text-center font-bold text-xl sm:text-2xl md:text-3xl tracking-wide"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        animate={{ opacity: [0.8, 1, 0.8] }}
      >
        <span className="text-[var(--pocky-red)]">POCKY</span>
        <span className="mx-2 text-[var(--gold-accent)]">×</span>
        <span className="text-[var(--holo-blue)]">HOLOLIVE INDONESIA</span>
      </motion.div>

      {/* SHIMMER OVERLAY */}
      <motion.div
        className="absolute inset-0 bg-[var(--white-mist-overlay)] pointer-events-none"
        animate={{
          opacity: [0, 0.1, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </section>
  );
};

export default SweetFinale;
