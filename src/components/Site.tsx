import { Loader, Nav, SmoothScroll } from "./Chrome";
import { GalleryProvider } from "./Gallery";
import { Hero } from "./Hero";
import { About, Bait, Cards, Columns, Faq, Floor, Footer, Marquee1, Marquee2, Offer, Programs, Statement, Zones } from "./Sections";

/* The whole one-page site. Stacked panels slide over each other as you scroll. */
export function Site() {
  return (
    <div className="relative">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <SmoothScroll />
      <Loader />
      <GalleryProvider>
        <Nav />
        <main id="main">
          <Hero />
          <Cards />
          <Marquee1 />
          <About />
          <Programs />
          <Offer />
          <Marquee2 />
          <Floor />
          <Bait />
          <Statement />
          <Columns />
          <Zones />
          <Faq />
        </main>
        <Footer />
      </GalleryProvider>
    </div>
  );
}
