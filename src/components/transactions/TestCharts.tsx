import React from "react";
import { Bar, Line, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Title,
  Filler,
  ArcElement,
} from "chart.js";

// ✅ REGISTER EVERYTHING PROPERLY
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Title,
  Filler,
  ArcElement
);

const TestCharts = () => {

  // ✅ SAFE STATIC DATA (NO BACKEND)
  const barData = {
    labels: ["A", "B", "C"],
    datasets: [
      {
        label: "Test Bar",
        data: [10, 20, 30],
        backgroundColor: "#9333EA",
      },
    ],
  };

  const lineData = {
    labels: ["Jan", "Feb", "Mar"],
    datasets: [
      {
        label: "Sales",
        data: [100, 200, 150],
        borderColor: "#22C55E",
        backgroundColor: "#22C55E33",
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const pieData = {
    labels: ["Cash", "Card", "Online"],
    datasets: [
      {
        data: [300, 200, 100],
        backgroundColor: ["#9333EA", "#22C55E", "#F43F5E"],
      },
    ],
  };

  return (
    <div style={{ padding: "20px", width: "100%" }}>
      <h2 style={{ marginBottom: "20px" }}>Charts Test (Working)</h2>

      {/* BAR CHART */}
      <div style={{ width: "100%", height: "300px" }}>
        <Bar
          data={barData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
          }}
        />
      </div>

      {/* LINE CHART */}
      <div style={{ width: "100%", height: "300px", marginTop: "40px" }}>
        <Line
          data={lineData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
          }}
        />
      </div>

      {/* PIE CHART */}
      <div style={{ width: "100%", height: "300px", marginTop: "40px" }}>
        <Pie
          data={pieData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
          }}
        />
      </div>
    </div>
  );
};

export default TestCharts;