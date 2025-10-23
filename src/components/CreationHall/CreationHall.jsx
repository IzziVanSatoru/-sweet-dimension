import React from "react";
import { motion } from "framer-motion";

const CreationHall = () => {
  const editions = [
    { title: "SPECIAL EDITION 1", talent: "Moona Hoshinova" },
    { title: "SPECIAL EDITION 2", talent: "Kureiji Ollie" },
    { title: "SPECIAL EDITION 3", talent: "Airani Iofifteen" },
  ];

  return (
    <section
      id="creation-hall"
      className="relative flex flex-col items-center justify-start min-h-screen overflow-hidden 
                 text-[var(--cream-white)] bg-[var(--galaxy-purple)] py-24 px-4"
    >
      {/* BACKGROUND GRADIENT GLOW */}
      <motion.div
        className="absolute inset-0 bg-[var(--gradient-sweet-spectrum)] opacity-30 blur-3xl"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* ATMOSPHERIC PARTICLES */}
      <motion.div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-[var(--soft-cyan)] opacity-40"
            style={{
              width: `${Math.random() * 8 + 4}px`,
              height: `${Math.random() * 8 + 4}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: ["0%", "20%", "0%"],
              opacity: [0.4, 0.8, 0.4],
              scale: [1, 1.4, 1],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>

      {/* TITLE SECTION */}
      <motion.h2
        className="relative z-10 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-wide mb-10 md:mb-14 
                   text-[var(--pocky-red)] drop-shadow-[0_0_25px_var(--pocky-red)] text-center uppercase"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        CREATION HALL
      </motion.h2>

      {/* ROTATING SPECIAL EDITION BOXES */}
      <div className="relative z-10 flex flex-wrap justify-center gap-6 sm:gap-10 md:gap-12">
        {editions.map((edition, i) => (
          <motion.div
            key={i}
            className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-52 md:h-52 
                       bg-[var(--cream-white)] bg-opacity-10 border border-[var(--gold-accent)] 
                       rounded-2xl shadow-[0_0_25px_var(--gold-accent)] flex flex-col justify-center items-center 
                       backdrop-blur-md cursor-pointer select-none"
            style={{
              transformOrigin: "center center",
              perspective: 1000,
            }}
            animate={{
              rotateY: [0, 360],
              rotateX: [10, -10, 10],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 14 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{
              scale: 1.15,
              rotateY: 15,
              rotateX: -5,
              boxShadow: "0 0 50px var(--pocky-red)",
            }}
            whileTap={{
              scale: 0.95,
              rotateY: 0,
              rotateX: 0,
            }}
          >
            {/* Inner animated glow layer */}
            <motion.div
              className="absolute inset-0 bg-[var(--gradient-galaxy-candy)] opacity-30 rounded-2xl blur-sm"
              animate={{
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Edition Title */}
            <h3 className="text-base sm:text-lg md:text-xl font-extrabold text-[var(--pocky-red)] mb-1 text-center drop-shadow-[0_0_20px_var(--pocky-red)]">
              {edition.title}
            </h3>

            {/* Talent Name */}
            <p className="text-xs sm:text-sm font-bold text-[var(--pocky-red)] drop-shadow-[0_0_12px_var(--pocky-red)] text-center">
              {edition.talent}
            </p>
          </motion.div>
        ))}
      </div>

      {/* FLOOR LIGHT REFLECTION */}
      <motion.div
        className="absolute bottom-0 w-full h-1/3 
                   bg-gradient-to-t from-[var(--pocky-red)]/50 via-[var(--gold-accent)]/10 to-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      />

      {/* LIGHT ORBIT EFFECT */}
      <motion.div
        className="absolute w-[500px] sm:w-[600px] md:w-[700px] 
                   h-[500px] sm:h-[600px] md:h-[700px] rounded-full 
                   border border-[var(--pocky-red)] opacity-10"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </section>
  );
};

export default CreationHall;
