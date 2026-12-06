import { IMG } from "../data";
import Photo from "../components/Photo";
import PageBanner from "../components/pagebannergal";

export default function About() {
  const points = [
    ["Our story", "Learn about the people and hospitality behind Rajdhani Restaurant."],
    ["Our kitchen", "Freshly prepared dishes made for sharing with family and friends."],
    ["Our dining room", "A welcoming place for everyday meals and special gatherings."],
  ];
  return (
    <>
      <PageBanner title="About Rajdhani Restaurant" sub="Warm hospitality and satisfying meals in Purba Bardhaman." />
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="h-[28rem] overflow-hidden rounded-3xl">
          <div data-parallax className="h-[120%]">
            <Photo src={IMG.about} alt="Our team or storefront" className="h-full" />
          </div>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {points.map(([title, text]) => (
            <div data-reveal key={title}>
              <h2 className="font-display text-2xl">{title}</h2>
              <p className="mt-3 text-stone-600">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
