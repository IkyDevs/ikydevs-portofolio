export type Swing = { a: number; v: number }; // sudut (deg), kecepatan (deg/s)

// Pendulum teredam, sudut dibatasi ±14 deg.
export function step({ a, v }: Swing, dt: number): Swing {
  v += (-38 * a - 2.4 * v) * dt;
  a = Math.max(-14, Math.min(14, a + v * dt));
  return { a, v };
}
