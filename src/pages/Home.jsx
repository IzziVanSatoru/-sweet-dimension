import React from "react";

// Components
import Header from "../components/Header/Header.jsx";
import HeroIntro from "../components/HeroIntro/HeroIntro.jsx";
import PortalOfFlavor from "../components/PortalOfFlavor/PortalOfFlavor.jsx";
import SweetStage from "../components/SweetStage/SweetStage.jsx";
import CreationHall from "../components/CreationHall/CreationHall.jsx";
import SweetFinale from "../components/SweetFinale/SweetFinale.jsx";
import Footer from "../components/Footer/Footer.jsx";

const Home = () => {
  return (
    <div className="relative w-full h-full overflow-x-hidden bg-[var(--dark-cocoa)] text-[var(--cream-white)]">
      {/* HEADER */}
      <Header />

      {/* MAIN CONTENT */}
      <main className="w-full h-full scroll-smooth">
        {/* SCENE 1: HERO INTRO */}
        <section id="hero-intro">
          <HeroIntro />
        </section>

        {/* SCENE 2: PORTAL OF FLAVOR */}
        <section id="portal-of-flavor">
          <PortalOfFlavor />
        </section>

        {/* SCENE 3: SWEET STAGE */}
        <section id="sweet-stage">
          <SweetStage />
        </section>

        {/* SCENE 4: CREATION HALL */}
        <section id="creation-hall">
          <CreationHall />
        </section>

        {/* SCENE 5: SWEET FINALE */}
        <section id="sweet-finale">
          <SweetFinale />
        </section>
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
};

export default Home;
