export function AnimatedBackground() {
  return (
    <div className="animated-background" aria-hidden="true">
      <span className="animated-background__grid" />
      <span className="animated-background__glow animated-background__glow--one" />
      <span className="animated-background__glow animated-background__glow--two" />
      <span className="particle particle--one" />
      <span className="particle particle--two" />
      <span className="particle particle--three" />
      <span className="particle particle--four" />
    </div>
  );
}
