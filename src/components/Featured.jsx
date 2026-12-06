import { FEATURED, IMG, THEME } from "../data";
import Photo from "./Photo";
import Button from "./Button";
import Heading from "./Heading";

export default function Featured({ addToCart }) {
  return (
    <section
      className={`relative bg-cover bg-center ${IMG.featuredBg ? "text-white [&_[data-reveal]>p]:text-white/80" : ""}`}
      style={IMG.featuredBg ? { backgroundImage: `url(${IMG.featuredBg})` } : undefined}
    >
      {/* Dark layer so the heading stays readable */}
      {/* {IMG.featuredBg && <div className="absolute inset-0 bg-black/60" />} */}

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-center px-6 py-28">
        <Heading title="Featured favourites" sub="Customer favourites from our kitchen." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED.map((item) => (
            <article data-reveal key={item.name} className="overflow-hidden rounded-3xl bg-white text-[#2b1d1a] shadow-sm">
              <Photo src={item.img} alt={item.name} side={item.side} className="h-72 lg:h-96" />
              <div className="p-5">
                <p className={`text-xs font-semibold ${THEME[item.side].text}`}>{THEME[item.side].label}</p>
                <h3 className="mt-1 font-display text-xl">{item.name}</h3>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-semibold">₹{item.price}</span>
                  <Button onClick={() => addToCart(item)} className={`${THEME[item.side].bg} !px-4 !py-2 text-white`}>Add</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
