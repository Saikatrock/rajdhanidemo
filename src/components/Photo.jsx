export default function Photo({ src, alt, side = "food", className = "" }) {
  const fallback = side === "cake" ? "from-[#e8a0b4] to-[#8f2447]" : "from-[#8fb39b] to-[#1f4438]";
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${fallback} ${className}`}>
      {src ? (
        <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <span className="absolute inset-0 grid place-items-center p-4 text-center text-sm text-white/80">{alt}</span>
      )}
    </div>
  );
}
