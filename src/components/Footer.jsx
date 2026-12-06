import { SHOP, NAV } from "../data";

export default function Footer({ go }) {
  return (
    <footer className="bg-gradient-to-r from-[#200122] to-[#6f0000] h-90 px-6 py-20 text-center text-white/70">
      <p className="font-script text-4xl text-white">{SHOP.name}</p>
      <p className="mt-2">{SHOP.address} · {SHOP.hours}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-5 text-sm">
        {NAV.map(([path, label]) => (
          <button key={path} onClick={() => go(path)} className="hover:text-white">{label}</button>
        ))}
      </div>
    </footer>
  );
}
