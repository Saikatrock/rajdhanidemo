export default function PageBanner({ title, sub, color = "bg-[#2b1d1a]" }) {
  return (
    <header className={`${color} px-6 pb-20 pt-36 text-center text-white`}>
      <h1 data-hero className="font-script text-5xl md:text-7xl">{title}</h1>
      <p data-hero className="mx-auto mt-4 max-w-xl text-white/80">{sub}</p>
    </header>
  );
}
