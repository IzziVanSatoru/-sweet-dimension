import React from "react";

const Footer = () => {
  return (
    <footer className="w-full text-center py-3 text-[10px] md:text-xs bg-[var(--dark-cocoa)] text-[var(--cream-white)] relative">
      {/* Thin glowing line separator */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-[var(--gold-accent)] shadow-[0_0_6px_var(--gold-accent)] opacity-60"></div>

      <div className="mt-2 opacity-80 tracking-wide">
        © 2025 Pocky Indonesia × Hololive Production | Terms | Privacy | Credits
      </div>
    </footer>
  );
};

export default Footer;
