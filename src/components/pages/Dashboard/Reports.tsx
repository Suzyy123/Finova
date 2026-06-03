import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { getUID } from "../../utils/GetUID";



ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface ReportItem {
  id: string;
  filename: string;
  revenue: number;
  expenses: number;
  profit: number;
  top_branch: Record<string, number>;
  payment_distribution: Record<string, number>;
  future_sales: { dates: string[]; sales: number[] };
}

interface Summary {
  total_revenue: number;
  total_expenses: number;
  net_profit: number;
}

const Reports = () => {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [reports, setReports] = useState<ReportItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchReports = async () => {
    try {
      const uid = getUID();
      const res = await axios.get(`http://localhost:8000/report/get-reports?uid=${uid}`);
      setSummary(res.data.summary);
      setReports(res.data.reports);
    } catch (err) {
      setError("Failed to load reports. Make sure the backend is running.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleDelete = async (id: string, filename: string) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${filename}"? This cannot be undone.`
    );
    if (!confirmed) return;

    setDeletingId(id);
    try {
      await axios.delete(`http://localhost:8000/report/delete/${id}`);
      setReports((prev) => prev.filter((r) => r.id !== id));
      await fetchReports();
    } catch (err) {
      alert("Failed to delete report.");
      console.error(err);
    } finally {
      setDeletingId(null);
    }
  };

  const handleDownload = () => {
    if (!reports.length) return;
    const rows = [
      ["Filename", "Revenue", "Expenses", "Profit"],
      ...reports.map((r) => [
        r.filename,
        `$${r.revenue}`,
        `$${r.expenses}`,
        `$${r.profit}`,
      ]),
    ];
    const csvContent =
      "data:text/csv;charset=utf-8," +
      rows.map((r) => r.join(",")).join("\n");
    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "finova_report.csv";
    link.click();
  };

  const barChartData = {
    labels: reports.map((r) =>
      r.filename.replace(".csv", "").replace(".xlsx", "")
    ),
    datasets: [
      {
        label: "Revenue",
        data: reports.map((r) => r.revenue),
        backgroundColor: "rgba(124,58,237,0.7)",
        borderRadius: 6,
      },
      {
        label: "Expenses",
        data: reports.map((r) => r.expenses),
        backgroundColor: "rgba(244,63,94,0.7)",
        borderRadius: 6,
      },
      {
        label: "Profit",
        data: reports.map((r) => r.profit),
        backgroundColor: "rgba(34,197,94,0.7)",
        borderRadius: 6,
      },
    ],
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-gray-500 text-sm">Loading reports...</p>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-6">
        {error}
      </div>
    );

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-800">Reports</h1>
        <p className="text-gray-500 mt-1">
          View detailed financial reports and analytics
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
          <div className="text-violet-500 text-xl mb-2">💰</div>
          <p className="text-sm text-gray-500">Total Revenue</p>
          <p className="text-lg font-semibold text-gray-800">
            ${summary?.total_revenue.toLocaleString() ?? "—"}
          </p>
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
          <div className="text-red-400 text-xl mb-2">📉</div>
          <p className="text-sm text-gray-500">Total Expenses</p>
          <p className="text-lg font-semibold text-gray-800">
            ${summary?.total_expenses.toLocaleString() ?? "—"}
          </p>
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
          <div className="text-green-500 text-xl mb-2">📊</div>
          <p className="text-sm text-gray-500">Net Profit</p>
          <p className="text-lg font-semibold text-green-600">
            ${summary?.net_profit.toLocaleString() ?? "—"}
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Revenue vs Expenses vs Profit
        </h2>
        {reports.length > 0 ? (
          <div style={{ height: "280px" }}>
            <Bar
              data={barChartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: "top" } },
                scales: {
                  y: {
                    ticks: {
                      callback: (v) => `$${Number(v).toLocaleString()}`,
                    },
                  },
                },
              }}
            />
          </div>
        ) : (
          <div className="h-64 bg-gray-50 rounded-xl flex items-center justify-center">
            <p className="text-gray-400 text-sm">
              No data yet — upload a file first
            </p>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">
            Detailed Report
          </h2>
          <button
            onClick={handleDownload}
            className="text-violet-500 text-sm hover:underline"
          >
            ⬇ Download CSV
          </button>
        </div>

        {reports.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-gray-500 border-b">
                <tr>
                  <th className="py-3 pr-4">File</th>
                  <th className="py-3 pr-4">Revenue</th>
                  <th className="py-3 pr-4">Expenses</th>
                  <th className="py-3 pr-4">Profit</th>
                  <th className="py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {reports.map((r, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-50">
                    <td className="py-3 pr-4 text-gray-500 text-xs">
                      📄 {r.filename}
                    </td>
                    <td className="py-3 pr-4">
                      ${r.revenue.toLocaleString()}
                    </td>
                    <td className="py-3 pr-4">
                      ${r.expenses.toLocaleString()}
                    </td>
                    <td
                      className={`py-3 pr-4 font-medium ${
                        r.profit >= 0 ? "text-green-600" : "text-red-500"
                      }`}
                    >
                      ${r.profit.toLocaleString()}
                    </td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => handleDelete(r.id, r.filename)}
                        disabled={deletingId === r.id}
                        className="text-red-500 hover:text-red-700 text-xs font-medium hover:underline disabled:opacity-40 transition"
                      >
                        {deletingId === r.id ? "Deleting..." : "🗑 Delete"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-400 text-sm text-center py-8">
            No reports found. Upload a transaction file to get started.
          </p>
        )}
      </div>
    </div>
  );
};

export default Reports;