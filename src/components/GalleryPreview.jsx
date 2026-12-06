import { IMG } from "../data";
import Button from "./Button";
import Heading from "./Heading";
import Photo from "./Photo";

export default function GalleryPreview({ go }) {
  return (
    <section className="mx-auto flex min-h-screen flex-col justify-center w-full max-w-7xl px-6 py-24">
      <Heading title="From our gallery" sub="A peek at our dishes and dining space." />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {IMG.gallery.slice(0, 3).map((g) => (
          <div data-reveal key={g.label}>
            <Photo src={g.src} alt={g.label} side="food" className="aspect-square rounded-2xl md:aspect-[3/4]" />
          </div>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Button onClick={() => go("/gallery")} className="bg-[#2b1d1a] text-white">View full gallery</Button>
      </div>
    </section>
  );
}
