import { motion } from "framer-motion";

const lines = [
  { x1: 210, y1: 60,  x2: 430, y2: 160, duration: 1 },
  { x1: 210, y1: 200, x2: 430, y2: 200, duration: 1.2 },
  { x1: 210, y1: 340, x2: 430, y2: 280, duration: 1.4 }
];

function ConnectionLines() {
  return (
    <svg
      className="hidden md:block absolute top-0 left-0 w-full h-full pointer-events-none"
      viewBox="0 0 800 400"
    >
      {lines.map((line, i) => (
        <motion.line
          key={i}
          {...line}
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: line.duration }}
        />
      ))}
    </svg>
  );
}

export default ConnectionLines;