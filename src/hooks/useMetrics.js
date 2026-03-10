import { useQuery } from "@tanstack/react-query";

export function useMetrics() {
  return useQuery({
    queryKey: ["metrics"],
    queryFn: async () => {
      const response = await fetch("https://dummyjson.com/products");

      if (!response.ok) {
        throw new Error("Failed to fetch metrics");
      }

      const data = await response.json();

      return [
        { label: "CPU", value: data.products[0].stock },
        { label: "GPU", value: data.products[1].stock },
        { label: "RAM", value: data.products[2].stock },
        { label: "Network", value: data.products[3].stock }
      ];
    }
  });
}