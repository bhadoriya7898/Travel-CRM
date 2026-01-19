import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Title,
  Tooltip,
} from "chart.js";
import { useEffect, useRef, useState } from "react";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const YearlyQueriesChart = ({ chartData, chartOptions, hasData }) => {
  const chartRef = useRef(null);
  const [gradientData, setGradientData] = useState(chartData);

  useEffect(() => {
    if (!chartRef.current || !chartData) return;
    const chart = chartRef.current;
    const ctx = chart.canvas.getContext("2d");

    const gradient = ctx.createLinearGradient(0, 0, 0, chart.height);
    gradient.addColorStop(0, "#E3ADFF");
    gradient.addColorStop(1, "#673EE2");

    const fadedGradient = ctx.createLinearGradient(0, 0, 0, chart.height);
    fadedGradient.addColorStop(0, "rgba(227,173,255,0.15)");
    fadedGradient.addColorStop(1, "rgba(103,62,226,0.15)");

    setGradientData({
      ...chartData,
      datasets: chartData.datasets.map((ds, i) => ({
        ...ds,
        backgroundColor: i === 0 ? gradient : fadedGradient,
      })),
    });
  }, [chartData]);

  return (
    <div className="border-border-color border-1 rounded-[20px] p-[28px] gap-[28px] w-full bg-white">
      <h1 className="font-outfit text-[32px] font-medium text-text-primary">
        This Year Queries
      </h1>
      <div style={{ height: 400, width: "100%" }}>
        {hasData && gradientData ? (
          <Bar ref={chartRef} data={gradientData} options={chartOptions} />
        ) : (
          <div className="flex items-center justify-center h-full text-text-secondary font-medium">
            No record found
          </div>
        )}
      </div>
    </div>
  );
};

export default YearlyQueriesChart;
