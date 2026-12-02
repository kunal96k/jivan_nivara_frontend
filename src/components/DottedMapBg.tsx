export function DottedMapBg() {
  // Deterministic world-map continent dot grid matching the reference's airy dotted backdrop
  const rows = 26;
  const cols = 64;
  const dots: { x: number; y: number }[] = [];

  const inContinent = (nx: number, ny: number): boolean => {
    // North America
    if (nx >= 0.08 && nx <= 0.30 && ny >= 0.14 && ny <= 0.50) {
      const dist = Math.hypot((nx - 0.19) * 1.15, (ny - 0.31) * 1.3);
      if (dist < 0.16 && !(nx > 0.25 && ny > 0.38)) return true;
    }
    // South America
    if (nx >= 0.23 && nx <= 0.36 && ny >= 0.52 && ny <= 0.90) {
      const dist = Math.hypot((nx - 0.29) * 1.6, (ny - 0.68) * 1.05);
      if (dist < 0.15) return true;
    }
    // Europe
    if (nx >= 0.44 && nx <= 0.60 && ny >= 0.14 && ny <= 0.38) {
      const dist = Math.hypot((nx - 0.52) * 1.35, (ny - 0.26) * 1.45);
      if (dist < 0.13) return true;
    }
    // Africa
    if (nx >= 0.44 && nx <= 0.61 && ny >= 0.39 && ny <= 0.78) {
      const dist = Math.hypot((nx - 0.52) * 1.4, (ny - 0.56) * 1.1);
      if (dist < 0.16) return true;
    }
    // Asia + India prominent
    if (nx >= 0.58 && nx <= 0.89 && ny >= 0.14 && ny <= 0.64) {
      const mainAsia = Math.hypot((nx - 0.73) * 0.95, (ny - 0.34) * 1.3);
      const indiaSub = Math.hypot((nx - 0.69) * 2.2, (ny - 0.52) * 1.5);
      if (mainAsia < 0.19 || indiaSub < 0.12) return true;
    }
    // Australia
    if (nx >= 0.77 && nx <= 0.92 && ny >= 0.66 && ny <= 0.86) {
      const dist = Math.hypot((nx - 0.84) * 1.45, (ny - 0.76) * 1.65);
      if (dist < 0.11) return true;
    }
    return false;
  };

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const nx = (c + 0.5) / cols;
      const ny = (r + 0.5) / rows;
      if (inContinent(nx, ny)) {
        dots.push({ x: c * 22 + 12, y: r * 20 + 12 });
      }
    }
  }

  return (
    <svg
      viewBox={`0 0 ${cols * 22 + 24} ${rows * 20 + 24}`}
      className="w-full h-full object-cover pointer-events-none select-none"
      aria-hidden="true"
    >
      {dots.map((dot, idx) => (
        <circle key={idx} cx={dot.x} cy={dot.y} r="3.1" fill="#D5D8DC" opacity="0.72" />
      ))}
    </svg>
  );
}
