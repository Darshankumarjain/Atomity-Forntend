import { motion } from "framer-motion";
import MetricsCard from "./MetricsCard";
import CloudNode from "./CloudNode";
import ConnectionLines from "./ConnectionLines";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

const item = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0 }
};

function FeatureSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-black px-6 py-16 gap-20">
      
      <h2
        className="text-white font-semibold text-center"
        style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)" }}
      >
        Unified Cloud Visibility
      </h2>

      <div className="relative flex flex-col md:flex-row items-center gap-12 md:gap-20">

        <ConnectionLines />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          className="flex flex-col gap-6 z-10"
        >
          <motion.div variants={item}>
            <CloudNode name="AWS" />
          </motion.div>

          <motion.div variants={item}>
            <CloudNode name="Azure" />
          </motion.div>

          <motion.div variants={item}>
            <CloudNode name="Google Cloud" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="z-10"
        >
          <MetricsCard />
        </motion.div>

      </div>
    </section>
  );
}

export default FeatureSection;