import GalleryPreview from "../components/GalleryPreview";
import { IMG } from "../data";
import Photo from "../components/Photo";
import Button from "../components/Button";
import Hero from "../components/Hero";
import Featured from "../components/Featured";
import Testimonials from "../components/Testimonials";

export default function Home({ go, addToCart }) {
  return (
    <>
      <Hero go={go} />
      <Featured addToCart={addToCart} />
      <section className="mx-auto grid min-h-screen w-full max-w-7xl content-center items-center gap-12 px-6 py-24 md:grid-cols-2">
        <div data-reveal>
          <Photo src={IMG.about} alt="Inside Rajdhani Restaurant" side="food" className="h-[28rem] rounded-3xl md:h-[75vh]" />
        </div>
        <div data-reveal>
          <h2 className="font-display text-4xl">Welcome to Rajdhani Restaurant</h2>
          <p className="mt-4 text-stone-600">Join us for freshly prepared food and a warm dining experience in Purba Bardhaman.</p>
          <Button onClick={() => go("/about")} className="mt-6 bg-[#2b1d1a] text-white">About us</Button>
        </div>
      </section>
      <GalleryPreview go={go} />
      <Testimonials />
    </>
  );
}
