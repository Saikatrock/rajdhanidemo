import { TESTIMONIALS } from "../data";
import Heading from "./Heading";

export default function Testimonials() {
  return (
    <section className="flex min-h-screen flex-col justify-center bg-[#f6ead9] px-6 py-24">
      <Heading title="What guests say" />
      <div className="mx-auto grid w-full max-w-7xl gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <figure data-reveal key={t.about} className="flex min-h-40 flex-col justify-between rounded-3xl bg-white p-8">
            <blockquote className="font-display text-xl leading-relaxed">“{t.text}”</blockquote>
            <figcaption className="mt-6 text-sm text-stone-500">{t.name} · {t.about}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}