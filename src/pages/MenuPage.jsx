import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { THEME } from "../data";
import Button from "../components/Button";
import Photo from "../components/Photo";
import PageBanner from "../components/PageBanner";

export default function MenuPage({ side, menu, go, addToCart }) {
  const theme = THEME[side];
  const [active, setActive] = useState("All");
  const categories = ["All", ...Object.keys(menu)];
  const shown = Object.entries(menu).filter(([category]) => active === "All" || category === active);

  // Page height changes after filtering, so recalculate scroll positions
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [active]);
  const other = ["/", "Back to home"];

  return (
    <>
      <PageBanner
        color={theme.bg}
        title="The Menu"
        sub="Good food, served warm."
      />
      {/* Category bar: stays under the navbar, swipes sideways on mobile */}
      <div className="sticky top-20 z-30 bg-[#fff8ef]/95 py-3 shadow-sm backdrop-blur">
        <div className="mx-auto flex w-fit max-w-full gap-3 overflow-x-auto px-6 py-1">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              aria-pressed={active === category}
              className={`shrink-0 rounded-full px-5 py-2 text-sm font-semibold transition ${active === category ? `${theme.bg} text-white` : `${theme.soft} ${theme.text}`}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-4xl px-6 py-12">
        {shown.map(([category, items]) => (
          <div key={category} className="mb-14">
            <h2 className={`mb-6 font-display text-3xl ${theme.text}`}>{category}</h2>
            <ul className="space-y-3">
              {items.map((item) => (
                <li key={item.name} className={`flex items-center gap-4 rounded-2xl p-3 sm:p-4 ${theme.soft}`}>
                  <Photo src={item.img} alt={item.name} side={side} className="h-24 w-24 shrink-0 rounded-xl text-[0px] sm:h-28 sm:w-28" />
                  <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-stone-600">{item.desc}</p>
                    </div>
                    <div className="flex shrink-0 items-center justify-between gap-4">
                      <span className="font-semibold">₹{item.price}</span>
                      <Button onClick={() => addToCart(item)} className={`${theme.bg} !px-4 !py-2 text-white`}>Add</Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="flex flex-wrap justify-center gap-4">
          <Button onClick={() => go("/order")} className={`${theme.bg} text-white`}>View your order</Button>
          <Button onClick={() => go(other[0])} className="border border-stone-400">{other[1]}</Button>
        </div>
      </section>
    </>
  );
}
