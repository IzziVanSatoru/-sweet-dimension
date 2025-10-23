import React from "react";

const Header = () => {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-[var(--white-mist-overlay)] border-b border-[var(--gold-accent)]
                 flex flex-col sm:flex-row justify-between items-center sm:items-center px-4 sm:px-8 py-3 sm:py-4 gap-2 sm:gap-0"
    >
      <div className="text-[var(--pocky-red)] font-bold text-lg sm:text-xl tracking-wider text-center sm:text-left">
        POCKY × HOLOLIVE ID
      </div>

      <nav
        className="flex flex-wrap justify-center sm:justify-end gap-3 sm:gap-8
                   text-[var(--cream-white)] text-xs sm:text-sm"
      >
        <button
          onClick={() => scrollToSection("hero-intro")}
          className="hover:text-[var(--gold-accent)] transition-colors"
        >
          Home
        </button>
        <button
          onClick={() => scrollToSection("portal-of-flavor")}
          className="hover:text-[var(--gold-accent)] transition-colors"
        >
          Portal
        </button>
        <button
          onClick={() => scrollToSection("sweet-stage")}
          className="hover:text-[var(--gold-accent)] transition-colors"
        >
          Stage
        </button>
        <button
          onClick={() => scrollToSection("creation-hall")}
          className="hover:text-[var(--gold-accent)] transition-colors"
        >
          Collection
        </button>
        <button
          onClick={() => scrollToSection("sweet-finale")}
          className="hover:text-[var(--gold-accent)] transition-colors"
        >
          Finale
        </button>
      </nav>
    </header>
  );
};

export default Header;
