import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Cursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      setPos({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", move);

    return () =>
      window.removeEventListener("mousemove", move);
  }, []);

  return (
    <motion.div
      animate={{
        x: pos.x - 10,
        y: pos.y - 10,
      }}
      transition={{
        type: "spring",
        damping: 20,
      }}
      style={{
        width: 20,
        height: 20,
        borderRadius: "50%",
        background: "rgba(0,0,0,0.2)",
        position: "fixed",
        pointerEvents: "none",
        zIndex: 9999,
        backdropFilter: "blur(5px)",
      }}
    />
  );
}