import React, { useEffect, useState } from "react";
import axios from "axios";
import { getUID } from "../../utils/GetUID";



interface HistoryItem {
  filename: string;
  status: string;
  records: number;
  revenue: number;
  uploaded_at: string | null;
}

interface HistoryResponse {
  total_uploads: number;
  total_records: number;
  history: HistoryItem[];
}


const formatDate = (dateStr: string | null) => {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const timeAgo = (dateStr: string | null) => {
  if (!dateStr) return null;
  const diff = Date.now() - new Date(dateStr).getTime();
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  return `${days} day${days > 1 ? "s" : ""} ago`;
};

const History = () => {
  const [data, setData] = useState<HistoryResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const uid = getUID();
        const res = await axios.get(`http://localhost:8000/history/uploads?uid=${uid}`);
        setData(res.data);
      } catch (err) {
        setError("Failed to load history. Make sure the backend is running.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-gray-500 text-sm">Loading history...</p>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-6">
        {error}
      </div>
    );

  const lastUpload = data?.history?.[0]?.uploaded_at ?? null;

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-800">History</h1>
        <p className="text-gray-500 mt-1">
          View your past uploads and activity
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
          <div className="text-violet-500 text-xl mb-2">📁</div>
          <p className="text-sm text-gray-500">Total Uploads</p>
          <p className="text-lg font-semibold text-gray-800">
            {data?.total_uploads ?? 0} Files
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
          <div className="text-violet-500 text-xl mb-2">📅</div>
          <p className="text-sm text-gray-500">Last Upload</p>
          <p className="text-lg font-semibold text-gray-800">
            {lastUpload ? timeAgo(lastUpload) : "—"}
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
          <div className="text-violet-500 text-xl mb-2">⚡</div>
          <p className="text-sm text-gray-500">Processed Records</p>
          <p className="text-lg font-semibold text-gray-800">
            {data?.total_records.toLocaleString() ?? 0}
          </p>
        </div>
      </div>

      {/* Upload History Table */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Upload History
        </h2>

        {data?.history.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-8">
            No uploads yet. Go to Upload Data to get started.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-gray-500 border-b">
                <tr>
                  <th className="py-3 pr-4">File Name</th>
                  <th className="py-3 pr-4">Date</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 pr-4">Records</th>
                  <th className="py-3 pr-4">Revenue</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {data?.history.map((item, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-50">
                    <td className="py-3 pr-4 flex items-center gap-2">
                      📄 {item.filename}
                    </td>
                    <td className="py-3 pr-4 text-gray-500">
                      {formatDate(item.uploaded_at)}
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full ${
                          item.status === "Completed"
                            ? "bg-green-50 text-green-600"
                            : "bg-yellow-50 text-yellow-600"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3 pr-4">
                      {item.records > 0
                        ? item.records.toLocaleString()
                        : "—"}
                    </td>
                    <td className="py-3 pr-4 text-violet-600 font-medium">
                      ${item.revenue.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default History;