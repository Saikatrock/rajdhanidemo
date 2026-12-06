export default function Heading({ title, sub }) {
  return (
    <div data-reveal className="mx-auto mb-12 max-w-2xl text-center">
      <h2 className="font-script text-[#2B1D1A] text-4xl md:text-5xl">{title}</h2>
      {sub && <p className="mt-3 text-stone-500">{sub}</p>}
    </div>
  );
}
