function computeKinematics({ velocity, angle, gravity = 9.81 }) {
  const v0 = Number(velocity) || 20;
  const rad = ((Number(angle) || 45) * Math.PI) / 180;
  const g = Number(gravity) || 9.81;

  const vx = v0 * Math.cos(rad);
  const vy = v0 * Math.sin(rad);
  const flightTime = (2 * vy) / g;
  const range = vx * flightTime;
  const maxHeight = (vy * vy) / (2 * g);

  const steps = 50;
  const trajectory = [];
  for (let i = 0; i <= steps; i++) {
    const t = (flightTime * i) / steps;
    const x = vx * t;
    const y = Math.max(0, vy * t - 0.5 * g * t * t);
    trajectory.push({
      t: Number(t.toFixed(3)),
      x: Number(x.toFixed(2)),
      y: Number(y.toFixed(2)),
    });
  }

  return {
    flightTime: Number(flightTime.toFixed(2)),
    range: Number(range.toFixed(2)),
    maxHeight: Number(maxHeight.toFixed(2)),
    trajectory,
  };
}

module.exports = { computeKinematics };

