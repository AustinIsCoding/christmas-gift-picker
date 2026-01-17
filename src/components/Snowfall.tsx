import { useState } from "react";

type Snowflake = {
  id: number;
  left: number;
  animationDuration: number;
  animationDelay: number;
  fontSize: number;
  opacity: number;
};

const createSnowflakes = (count: number): Snowflake[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    animationDuration: 10 + Math.random() * 20,
    animationDelay: Math.random() * 10,
    fontSize: 10 + Math.random() * 10,
    opacity: 0.3 + Math.random() * 0.4,
  }));
};

const Snowfall = () => {
  const [snowflakes] = useState<Snowflake[]>(() => createSnowflakes(50));

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="snowflake"
          style={{
            left: `${flake.left}%`,
            animationDuration: `${flake.animationDuration}s`,
            animationDelay: `${flake.animationDelay}s`,
            fontSize: `${flake.fontSize}px`,
            opacity: flake.opacity,
          }}
        >
          ❄
        </div>
      ))}
    </div>
  );
};

export default Snowfall;
