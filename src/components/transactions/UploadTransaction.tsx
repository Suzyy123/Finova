import React, { useRef, useState } from "react";
import axios from "axios";
import { Bar, Line, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  PointElement, LineElement, ArcElement, Title, Tooltip, Legend, Filler,
} from "chart.js";
import { getUID } from "../utils/GetUID";

ChartJS.register(
  CategoryScale, LinearScale, BarElement, PointElement,
  LineElement, ArcElement, Title, Tooltip, Legend, Filler
);

const UploadTransactions = () => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [fileName, setFileName]       = useState<string | null>(null);
  const [file, setFile]               = useState<File | null>(null);
  const [loading, setLoading]         = useState(false);
  const [analysis, setAnalysis]       = useState<any>(null);
  const [barChartData, setBarChartData]   = useState<any>(null);
  const [lineChartData, setLineChartData] = useState<any>(null);
  const [pieChartData, setPieChartData]   = useState<any>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
      setFileName(e.target.files[0].name);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    const uid = getUID();
    if (!uid) { alert("Please log in first."); return; }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("uid", uid);   // ✅ send uid

    try {
      setLoading(true);
      const res = await axios.post(
        "http://127.0.0.1:8000/upload/upload-transactions",
        formData
      );

      const a = res.data.analysis;
      if (!a) { alert("No analysis returned"); return; }

      setAnalysis(a);

      setBarChartData({
        labels: Object.keys(a.sales_by_branch),
        datasets: [{
          label: "Total Sales by Branch",
          data: Object.values(a.sales_by_branch),
          backgroundColor: ["rgba(124,58,237,0.7)", "rgba(59,130,246,0.7)", "rgba(34,197,94,0.7)"],
          borderRadius: 6,
        }],
      });

      setLineChartData({
        labels: a.sales_trend.dates,
        datasets: [{
          label: "Sales Trend",
          data: a.sales_trend.sales,
          borderColor: "#3B82F6",
          backgroundColor: "#3B82F633",
          tension: 0.4,
          fill: true,
          pointRadius: 4,
        }],
      });

      setPieChartData({
        labels: Object.keys(a.payment_distribution),
        datasets: [{
          data: Object.values(a.payment_distribution),
          backgroundColor: ["#9333EA", "#3B82F6", "#22C55E"],
          borderWidth: 2,
          borderColor: "#fff",
        }],
      });
      alert("File uploaded and analyzed successfully!");

    } catch (error) {
      console.error(error);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: "top" as const } },
  };

  return (
    <div className="p-8 min-h-screen bg-gray-50">
      <h1 className="text-2xl font-semibold mb-6">Upload Transactions</h1>

      <div
        onClick={() => fileInputRef.current?.click()}
        className="border-2 border-dashed border-violet-300 p-10 text-center cursor-pointer bg-white rounded-xl hover:border-violet-500 transition-colors"
      >
        <p className="text-gray-500">Click to upload CSV / Excel</p>
        <input type="file" ref={fileInputRef} className="hidden" accept=".csv,.xlsx,.xls" onChange={handleFileSelect} />
      </div>

      {fileName && <p className="mt-2 text-sm text-gray-600">📄 {fileName}</p>}

      <button
        onClick={handleUpload}
        disabled={!file || loading}
        className="mt-4 bg-violet-500 hover:bg-violet-600 disabled:opacity-50 text-white px-6 py-2 rounded transition-colors"
      >
        {loading ? "Uploading..." : "Upload"}
      </button>

      {analysis && (
        <div className="grid grid-cols-3 gap-4 mt-10">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-sm text-gray-500">Total Revenue</p>
            <p className="text-2xl font-semibold text-violet-600">${analysis.total_revenue.toFixed(2)}</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-sm text-gray-500">Total Expenses</p>
            <p className="text-2xl font-semibold text-red-500">${analysis.total_expenses.toFixed(2)}</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-sm text-gray-500">Net Profit</p>
            <p className="text-2xl font-semibold text-green-500">${analysis.net_profit.toFixed(2)}</p>
          </div>
        </div>
      )}

      {barChartData && (
        <div className="bg-white rounded-xl p-6 mt-6 shadow-sm">
          <h2 className="text-lg font-medium mb-4">Total Sales by Branch</h2>
          <div style={{ height: "300px" }}><Bar data={barChartData} options={chartOptions} /></div>
        </div>
      )}

      {lineChartData && (
        <div className="bg-white rounded-xl p-6 mt-6 shadow-sm">
          <h2 className="text-lg font-medium mb-4">Sales Trend Over Time</h2>
          <div style={{ height: "300px" }}><Line data={lineChartData} options={chartOptions} /></div>
        </div>
      )}

      {pieChartData && (
        <div className="bg-white rounded-xl p-6 mt-6 shadow-sm">
          <h2 className="text-lg font-medium mb-4">Payment Distribution</h2>
          <div style={{ height: "350px" }}><Pie data={pieChartData} options={chartOptions} /></div>
        </div>
      )}
    </div>
  );
};

export default UploadTransactions;