import { useLayoutEffect, useRef, useState } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { THEME } from "./data";
import { reducedMotion } from "./utils";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import Home from "./pages/Home";
import Restaurant from "./pages/Restaurant";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Order from "./pages/Order";
import NotFound from "./pages/NotFound";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const { pathname: route } = useLocation();
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const pageRef = useRef(null);
  const curtainRef = useRef(null);
  const curtainText = useRef(null);
  const busy = useRef(false);

  // Curtain transition for the restaurant page
  const go = (path) => {
    if (busy.current || path === window.location.pathname) return;
    const side = path === "/restaurant" ? "food" : null;

    if (!side || reducedMotion()) {
      navigate(path);
      return;
    }

    busy.current = true;
    const curtain = curtainRef.current;
    curtain.style.backgroundColor = "#1f4438";
    curtainText.current.textContent = THEME[side].label;

    gsap
      .timeline({ onComplete: () => (busy.current = false) })
      .set(curtain, { display: "grid", clipPath: "circle(0% at 50% 50%)" })
      .to(curtain, { clipPath: "circle(75% at 50% 50%)", duration: 0.65, ease: "power3.in" })
      .fromTo(curtainText.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 })
      .add(() => navigate(path))
      .to(curtain, { opacity: 0, duration: 0.5 }, "+=0.35")
      .set(curtain, { display: "none", opacity: 1 });
  };

  // GSAP animations, rebuilt on every page change
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    if (reducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero]", { y: 40, opacity: 0, duration: 0.9, stagger: 0.15, ease: "power3.out" });

      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray("[data-parallax]").forEach((el) => {
        gsap.to(el, {
          yPercent: -15,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, [route]);

  const addToCart = (item) =>
    setCart((c) =>
      c.some((i) => i.name === item.name)
        ? c.map((i) => (i.name === item.name ? { ...i, qty: i.qty + 1 } : i))
        : [...c, { name: item.name, price: item.price, qty: 1 }]
    );

  const changeQty = (name, delta) =>
    setCart((c) => c.map((i) => (i.name === name ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0));

  const count = cart.reduce((n, i) => n + i.qty, 0);

  return (
    <div className="min-h-screen bg-[#fff8ef] text-[#2b1d1a]">
      <Navbar route={route} go={go} count={count} />
      <main ref={pageRef} key={route}>
        <Routes>
          <Route path="/" element={<Home go={go} addToCart={addToCart} />} />
          <Route path="/restaurant" element={<Restaurant go={go} addToCart={addToCart} />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/order" element={<Order cart={cart} changeQty={changeQty} go={go} />} />
          <Route path="*" element={<NotFound go={go} />} />
        </Routes>
      </main>
      <Footer go={go} />
      <WhatsAppButton />

      <div ref={curtainRef} aria-hidden="true" style={{ display: "none" }} className="fixed inset-0 z-[70] place-items-center text-white">
        <span ref={curtainText} className="font-display text-5xl italic md:text-7xl" />
      </div>
    </div>
  );
}
