import React from "react";
import { motion } from "framer-motion";

const SweetStage = () => {
  return (
    <section
      id="sweet-stage"
      className="relative flex flex-col justify-center items-center min-h-screen overflow-hidden 
                 bg-[var(--dark-cocoa)] text-[var(--cream-white)] px-4 sm:px-8 md:px-12 lg:px-16"
    >
      {/* Background holographic light beams */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-[var(--holo-blue)] via-[var(--strawberry-pink)] to-[var(--gold-accent)] 
                   opacity-20 blur-2xl"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Stage base */}
      <motion.div
        className="absolute bottom-0 left-0 w-full h-1/4 sm:h-1/3 bg-[var(--chocolate-brown)] bg-opacity-70 
                   backdrop-blur-sm shadow-inner"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />

      {/* Title */}
      <motion.h2
        className="relative z-10 text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-10 
                   text-[var(--gold-accent)] tracking-wide drop-shadow-[0_0_10px_var(--gold-accent)] text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        SWEET STAGE
      </motion.h2>

      {/* Triple panel showcase */}
      <motion.div
        className="relative z-10 flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-8 md:gap-10 
                   w-full max-w-6xl px-2 sm:px-10"
        initial={{ x: "-10%" }}
        animate={{ x: ["-10%", "10%", "-10%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* MOONA PANEL */}
        <motion.div
          className="flex flex-col items-center bg-[var(--chocolate-brown)] bg-opacity-60 rounded-2xl 
                     p-4 sm:p-6 w-52 sm:w-60 md:w-72 shadow-[0_0_20px_var(--gold-accent)] text-center"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <img
            src="https://i.pinimg.com/736x/17/b3/22/17b32281663c123520a51416bcf9cc20.jpg"
            alt="Moona Hoshinova"
            className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full object-cover 
                       shadow-[0_0_15px_var(--gold-accent)] mb-3 sm:mb-4"
          />
          <h3 className="text-xl sm:text-2xl font-bold text-[var(--cream-white)]">MOONA</h3>
          <p className="text-xs sm:text-sm text-[var(--soft-cyan)]">Chocolate Galaxy Style</p>
        </motion.div>

        {/* RISU PANEL */}
        <motion.div
          className="flex flex-col items-center bg-[var(--dark-cocoa)] bg-opacity-60 rounded-2xl 
                     p-4 sm:p-6 w-52 sm:w-60 md:w-72 shadow-[0_0_20px_var(--strawberry-pink)] text-center"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <img
            src="https://i.pinimg.com/1200x/6c/dc/a8/6cdca82dc09f9a5ad7e227eb31c84377.jpg"
            alt="Ayunda Risu"
            className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full object-cover 
                       shadow-[0_0_15px_var(--strawberry-pink)] mb-3 sm:mb-4"
          />
          <h3 className="text-xl sm:text-2xl font-bold text-[var(--cream-white)]">RISU</h3>
          <p className="text-xs sm:text-sm text-[var(--soft-cyan)]">Crunchy Beat Rhythm Mode</p>
        </motion.div>

        {/* IOFI PANEL */}
        <motion.div
          className="flex flex-col items-center bg-[var(--galaxy-purple)] bg-opacity-60 rounded-2xl 
                     p-4 sm:p-6 w-52 sm:w-60 md:w-72 shadow-[0_0_20px_var(--holo-blue)] text-center"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <img
            src="https://i.pinimg.com/1200x/44/12/5f/44125f91180bd91f92ef71f21d240d2e.jpg"
            alt="Airani Iofi"
            className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full object-cover 
                       shadow-[0_0_15px_var(--holo-blue)] mb-3 sm:mb-4"
          />
          <h3 className="text-xl sm:text-2xl font-bold text-[var(--cream-white)]">IOFI</h3>
          <p className="text-xs sm:text-sm text-[var(--soft-cyan)]">Strawberry Spectrum Look</p>
        </motion.div>
      </motion.div>

      {/* Animated light pulses syncing with BGM */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1 bg-[var(--gold-accent)] opacity-80"
        animate={{
          scaleX: [0.5, 1.2, 0.7, 1],
          opacity: [0.3, 1, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </section>
  );
};

export default SweetStage;
