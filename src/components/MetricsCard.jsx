import AnimatedBar from "./AnimatedBar";
import { useMetrics } from "../hooks/useMetrics";

function MetricsCard() {
  const { data, isLoading, error } = useMetrics();

  if (isLoading) return <p className="text-sm text-gray-400">Loading metrics...</p>;
  if (error) return <p className="text-sm text-red-400">Failed to load metrics</p>;

  return (
    <div className="bg-gradient-to-br from-blue-950 to-gray-900 p-8 rounded-2xl w-full max-w-[360px] md:max-w-[420px] border border-blue-900 shadow-[0_0_40px_rgba(59,130,246,0.2)]">
      <h2 className="text-xl md:text-2xl font-semibold text-white mb-6">
        Resource Usage
      </h2>

      {data.map((item, index) => (
        <AnimatedBar key={index} {...item} />
      ))}
    </div>
  );
}

export default MetricsCard;