export default function PageBanner({ title, sub, color = "bg-white" }) {
  return (
    <header className={`${color} px-6 pb-20 pt-36 text-center text-[#2B1D1A]`}>
      <h1 data-hero className="font-script text-5xl md:text-7xl">{title}</h1>
      <p data-hero className="mx-auto mt-4 max-w-xl text-white/80">{sub}</p>
    </header>
  );
}
