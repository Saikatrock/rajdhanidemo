import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMG } from "../data";
import Photo from "../components/Photo";
import Button from "../components/Button";
import PageBanner from "../components/pagebannergal";

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(null);
  const shown = IMG.gallery.filter((g) => filter === "All" || g.type === filter);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [filter]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <PageBanner  title="Gallery" sub="Our food, dining room and restaurant." />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {["All", "Food", "Space"].map((f) => (
            <Button key={f} onClick={() => setFilter(f)} className={filter === f ? "bg-[#2b1d1a] text-white" : "bg-white"}>{f}</Button>
          ))}
        </div>
        {/* The reveal animation is on the wrapper so filtering never hides tiles */}
        <div data-reveal className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {shown.map((g) => (
            <button key={g.label} onClick={() => setOpen(g)} className="overflow-hidden rounded-2xl transition hover:scale-[1.03]">
              <Photo src={g.src} alt={g.label} side="food" className="aspect-square" />
            </button>
          ))}
        </div>
      </section>
      {open && (
        <div role="dialog" aria-label={open.label} onClick={() => setOpen(null)} className="fixed inset-0 z-[60] grid place-items-center bg-black/85 p-6">
          <div className="w-full max-w-2xl">
            <Photo src={open.src} alt={open.label} side="food" className="aspect-square rounded-2xl" />
            <p className="mt-3 text-center text-white">{open.label} · tap to close</p>
          </div>
        </div>
      )}
    </>
  );
}
