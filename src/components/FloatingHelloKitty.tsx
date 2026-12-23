
import { motion } from "framer-motion";

const kitties = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 11) % 96}%`,
  top: `${(i * 53 + 7) % 94}%`,
  duration: 3 + (i % 5),
  delay: (i % 7) * 0.4,
  rotation: (i % 2 === 0 ? 1 : -1) * (5 + (i % 12)),
}));

export function FloatingHelloKitty() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {kitties.map((kitty) => (
        <motion.img
          key={kitty.id}
          src="/images/hello-kitty.png"
          alt=""
          aria-hidden="true"
          className="absolute w-7 h-7 object-contain opacity-35"
          style={{
            left: kitty.left,
            top: kitty.top,
          }}
          animate={{
            y: [-8, 8, -8],
            x: [-4, 4, -4],
            rotate: [
              -kitty.rotation,
              kitty.rotation,
              -kitty.rotation,
            ],
          }}
          transition={{
            duration: kitty.duration,
            delay: kitty.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
