import { motion } from "framer-motion";
import { tokens } from "../tokens/tokens";

function CloudNode({ name }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`${tokens.colors.nodeBg} text-white px-6 py-3 rounded-xl shadow-lg cursor-pointer`}
    >
      {name}
    </motion.div>
  );
}

export default CloudNode;