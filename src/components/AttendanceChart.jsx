import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import ChartDataLabels from "chartjs-plugin-datalabels";

// Register scales, elements, and plugins
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ChartDataLabels);

export default function AttendanceChart({ present, absent }) {
  const gradientColors = (ctx, chartArea) => {
    const chart = ctx.chart;
    const { ctx: context, chartArea: area } = chart;
    if (!area) return null;

    const gradient = context.createLinearGradient(0, area.bottom, 0, area.top);
    gradient.addColorStop(0, "#4caf50");
    gradient.addColorStop(1, "#81c784");
    return gradient;
  };

  const data = {
    labels: ["Present", "Absent"],
    datasets: [
      {
        label: "Days",
        data: [present, absent],
        backgroundColor: function (context) {
          return context.dataIndex === 0
            ? gradientColors(context, context.chart.chartArea)
            : "#f44336";
        },
        borderRadius: 10, // rounded bars
        maxBarThickness: 50,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Attendance (Last 30 days)" },
      datalabels: {
        color: "#fff",
        anchor: "end",
        align: "start",
        font: { weight: "bold", size: 14 },
        formatter: (value) => value,
      },
      tooltip: {
        callbacks: {
          label: (tooltipItem) => ` ${tooltipItem.label}: ${tooltipItem.raw} days`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 },
      },
    },
  };

  return (
    <div className="card chart-card">
      <div className="chart-wrap">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
