import { SHOP } from "./data";

export const waLink = (message) => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(message)}`;
export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
