const sparkles = Array.from({ length: 40 });

export default function Sparkles() {
  return (
    <>
      {sparkles.map((_, i) => (
        <span
          key={i}
          className="absolute animate-pulse text-yellow-300/20"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            fontSize: `${6 + Math.random() * 5}px`,
            opacity: Math.random(),
          }}
        >
          ✦
        </span>
      ))}
    </>
  );
}