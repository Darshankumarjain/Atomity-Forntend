import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { tokens } from "../tokens/tokens";

function AnimatedBar({ label, value }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;

    const timer = setInterval(() => {
      current += 1;

      if (current >= value) {
        current = value;
        clearInterval(timer);
      }

      setCount(current);
    }, 15);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="mb-4 md:mb-6">
      <div className="flex justify-between text-sm text-white mb-1">
        <span>{label}</span>
        <span>{count}</span>
      </div>

      <div className="w-full h-2 bg-gray-700 rounded">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: false }}
          transition={{ duration: 1 }}
          className={`${tokens.colors.accent} h-2 rounded`}
        />
      </div>
    </div>
  );
}

export default AnimatedBar;