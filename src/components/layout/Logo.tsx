const PETAL = "M0,-14 C-16,-20 -15,-40 0,-47 C15,-40 16,-20 0,-14Z";
const COLOURS = ["#f49ad2", "#2f9df4", "#f4775a", "#f49ad2", "#2f9df4", "#f4775a"];

export const Logo = () => (
  <svg viewBox="-50 -50 100 100" className="h-9 w-9" aria-hidden="true">
    {COLOURS.map((colour, index) => (
      <path key={index} d={PETAL} fill={colour} transform={`rotate(${index * 60})`} />
    ))}
  </svg>
);
