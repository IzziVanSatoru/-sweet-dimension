import React from "react";
import { motion } from "framer-motion";

const HeroIntro = () => {
  return (
    <section
      id="hero-intro"
      className="relative flex flex-col items-center justify-center h-screen overflow-hidden bg-[var(--dark-cocoa)] text-center"
    >
      {/* Background swirl layer */}
      <motion.div
        className="absolute inset-0 bg-[var(--gradient-galaxy-candy)] opacity-40"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%"],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "linear",
        }}
      />

      {/* Floating chocolate ribbons (simulated particles) */}
      <motion.div
        className="absolute w-full h-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-24 bg-[var(--chocolate-brown)] rounded-full opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: ["0%", "20%", "0%"],
              rotate: [0, 20, -20, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>

      {/* Main text container */}
      <motion.div
        className="relative z-10 flex flex-col items-center space-y-3 px-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <motion.h1
          className="text-5xl md:text-7xl font-extrabold text-[var(--cream-white)] drop-shadow-[0_0_10px_var(--gold-accent)]"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          WELCOME TO THE SWEET DIMENSION
        </motion.h1>

        <motion.p
          className="text-lg md:text-2xl text-[var(--soft-cyan)] tracking-wide"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          POCKY × HOLOLIVE INDONESIA SPECIAL EVENT
        </motion.p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 text-[var(--gold-accent)] text-sm tracking-widest"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        ↓ SCROLL
      </motion.div>
    </section>
  );
};

export default HeroIntro;
