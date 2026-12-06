import { useState } from "react";
import { SHOP, NAV } from "../data";
import Button from "./Button";

export default function Navbar({ route, go, count }) {
  const [open, setOpen] = useState(false);
  const click = (path) => {
    setOpen(false);
    go(path);
  };

  return (
    <nav className="fixed inset-x-0 top-0 z-40 px-4 pt-3">
      <div className="mx-auto font-script max-w-6xl rounded-3xl bg-[#fff8ef]/95 px-5 py-3 shadow-lg backdrop-blur">
        <div className="flex items-center justify-between">
          <button onClick={() => click("/")} className="font-script text-2xl">{SHOP.name}</button>
          <div className="hidden gap-6 text-sm lg:flex">
            {NAV.map(([path, label]) => (
              <button key={path} onClick={() => click(path)} className={route === path ? "font-bold text-[#8f2447]" : "hover:text-[#8f2447]"}>{label}</button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={() => click("/order")} className="bg-[#2b1d1a] !px-4 !py-2 text-white">Order ({count})</Button>
            <button onClick={() => setOpen(!open)} aria-expanded={open} className="px-2 text-sm font-semibold lg:hidden">{open ? "Close" : "Menu"}</button>
          </div>
        </div>
        {open && (
          <div className="mt-3 flex flex-col items-start gap-3 border-t pt-3 lg:hidden">
            {NAV.map(([path, label]) => (
              <button key={path} onClick={() => click(path)}>{label}</button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
