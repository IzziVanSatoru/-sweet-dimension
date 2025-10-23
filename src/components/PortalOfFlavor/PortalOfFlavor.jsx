import React from "react";
import { motion } from "framer-motion";

const PortalOfFlavor = () => {
  return (
    <section
      id="portal-of-flavor"
      className="relative flex flex-col md:flex-row items-center justify-center min-h-screen overflow-hidden 
                 bg-[var(--chocolate-brown)] text-[var(--cream-white)] px-4 sm:px-8 md:px-16 py-20 md:py-0"
    >
      {/* Swirling chocolate vortex background */}
      <motion.div
        className="absolute inset-0 bg-[var(--galaxy-purple)] opacity-30"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%"],
          rotate: [0, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Neon portal ring */}
      <motion.div
        className="absolute rounded-full border-4 border-[var(--holo-blue)] shadow-[0_0_40px_var(--holo-blue)]"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.2, 1], opacity: [0, 1, 0.9] }}
        transition={{ duration: 3, ease: "easeInOut" }}
        style={{
          width: "30vmin",
          height: "30vmin",
        }}
      />

      {/* Floating flavor symbols */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 1.5, delay: 1 }}
      >
        {["🍓", "🍫", "🍵"].map((symbol, i) => (
          <motion.span
            key={i}
            className="absolute text-3xl sm:text-4xl md:text-5xl"
            style={{
              left: `${20 + i * 30}%`,
              top: `${30 + i * 10}%`,
            }}
            animate={{
              y: ["0%", "10%", "0%"],
              opacity: [0.4, 1, 0.4],
              scale: [1, 1.2, 1],
              rotate: [0, 360],
            }}
            transition={{
              duration: 6 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {symbol}
          </motion.span>
        ))}
      </motion.div>

      {/* Left panel – character silhouette placeholder */}
      <motion.div
        className="relative md:absolute md:left-10 lg:left-24 text-center mt-16 md:mt-0 flex justify-center"
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <div className="w-40 h-56 sm:w-48 sm:h-64 md:w-64 md:h-80 
                        bg-[var(--white-mist-overlay)] rounded-2xl 
                        flex items-center justify-center 
                        text-[var(--strawberry-pink)] font-semibold text-sm sm:text-base md:text-lg">
          Moona Hoshinova
        </div>
      </motion.div>

      {/* Right panel – text box */}
      <motion.div
        className="relative md:absolute md:right-10 lg:right-24 max-w-xs sm:max-w-sm md:max-w-md 
                   text-center md:text-right space-y-2 sm:space-y-3 mt-8 md:mt-0"
        initial={{ x: 100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[var(--gold-accent)] leading-tight">
          Masuki Dunia Penuh Rasa
        </h2>
        <p className="text-sm sm:text-base md:text-lg text-[var(--lavender-light)] leading-relaxed">
          Setiap rasa membuka dimensi baru dari dunia Hololive.
        </p>
      </motion.div>

      {/* Portal expand → fade transition cue */}
      <motion.div
        className="absolute inset-0 bg-[var(--gradient-galaxy-candy)] mix-blend-screen pointer-events-none"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: [0, 2.5], opacity: [0, 0.6, 0] }}
        transition={{ duration: 3, ease: "easeInOut" }}
      />
    </section>
  );
};

export default PortalOfFlavor;
