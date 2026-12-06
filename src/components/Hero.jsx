import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SHOP, IMG } from "../data";
import { reducedMotion } from "../utils";
import Button from "./Button";

gsap.registerPlugin(ScrollTrigger);

const SIDES = [
  { side: "food", path: "/restaurant", title: "Welcome", text: "Freshly prepared meals, served with care.", cta: "Explore menu" },
];

export default function Hero({ go }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (reducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out", duration: 1 } })
        .from(".hero-bg", { scale: 1.25, duration: 1.8 })
        .from(".hero-name", { y: 60, scale: 0.85, opacity: 0 }, 0.2)
        .from(".hero-tag", { y: 20, opacity: 0 }, 0.6)
        .from(".hero-food", { x: 80, opacity: 0 }, 0.7);

      // On scroll: background drifts slowly, name moves up and fades
      const scrollTrigger = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero-layer", { yPercent: 20, ease: "none", scrollTrigger });
      gsap.to(".hero-title", { y: -80, opacity: 0, ease: "none", scrollTrigger: { ...scrollTrigger } });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative flex min-h-screen items-end overflow-hidden text-white">
      {/* One background for both sides */}
      <div className="hero-layer absolute inset-0">
        <div className="hero-bg absolute inset-0 bg-gradient-to-b from-[#8f2447] via-[#3d2326] to-[#1f4438] md:bg-gradient-to-r">

          {IMG.mobileHero && <img src={IMG.mobileHero} alt="" className="h-full w-full object-cover object-center md:hidden" />}
          {IMG.hero && <img src={IMG.hero} alt="" className="hidden h-full w-full object-cover md:block" />}
        </div>


      </div>
      {IMG.hero && <div className="absolute inset-0 bg-black/50" />}

      {SIDES.map((h) => (
        <div key={h.side} className="relative flex min-h-[50vh] items-center pb-24 pt-16 md:items-end md:py-0">
          <div className={`hero-${h.side} w-full px-8 text-center md:p-14 md:pb-20 ${h.side === "food" ? "md:text-right" : "md:text-left"}`}>
            <h2 className="font-para text-5xl text-[#E7000B] italic md:text-6xl" >{h.title}</h2>
            <p className={`mx-auto mt-2 max-w-xs text-white/80 ${h.side === "food" ? "md:mr-0" : "md:ml-0"}`}>{h.text}</p>
            <Button onClick={() => go(h.path)} className="mt-6 hover:bg-amber-100 bg-white text-stone-900">{h.cta}</Button>
          </div>
        </div>
      ))}
        
      {/* Brand name in the middle */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center px-4 md:top-[44%]">
        <div className="hero-title text-center text-[#fff8ef] [text-shadow:0_8px_30px_rgb(0_0_0/0.35)]">
          <h1 className="hero-name font-script text-[#FFA2A2] text-5xl leading-tight md:text-[8rem]" >{SHOP.name}</h1>
          <div className="hero-tag mt-3 flex items-center justify-center gap-4 text-[#f3d9a4]">
            <span className="h-px w-8 bg-current md:w-20" />
            <p className="text-sm font-bold uppercase tracking-widest md:text-xl">{SHOP.tagline}</p>
            <span className="h-px w-8 bg-current md:w-20" />
          </div>
        </div>
      </div>
    </section>
  );
}




