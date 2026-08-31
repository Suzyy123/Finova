import React, { useEffect, useState } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, Title, Tooltip, Legend, Filler,
} from "chart.js";
import { getUID } from "../../utils/GetUID";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

interface InsightItem  { title: string; detail: string; type: "positive" | "negative" | "neutral"; }
interface SuggestionItem { title: string; detail: string; priority: "high" | "medium" | "low"; }

interface InsightsData {
  sales_trend: string;
  profit_status: string;
  risk: string;
  top_product: string;
  total_revenue: number;
  avg_order_value: number;
  top_branch: string;
  top_payment: string;
  future_sales: number[];
  future_dates: string[];
  ai_summary: string;
  insights: InsightItem[];
  suggestions: SuggestionItem[];
}

const typeStyle = {
  positive: { card: "bg-green-50 border-green-200", badge: "bg-green-100 text-green-700", icon: "✅" },
  negative: { card: "bg-red-50 border-red-200",     badge: "bg-red-100 text-red-700",     icon: "⚠️" },
  neutral:  { card: "bg-blue-50 border-blue-200",   badge: "bg-blue-100 text-blue-700",   icon: "💡" },
};

const priorityStyle = {
  high:   { card: "bg-red-50 border-red-200",       badge: "bg-red-100 text-red-700",       label: "High Priority" },
  medium: { card: "bg-yellow-50 border-yellow-200", badge: "bg-yellow-100 text-yellow-700", label: "Medium Priority" },
  low:    { card: "bg-gray-50 border-gray-200",     badge: "bg-gray-100 text-gray-600",     label: "Low Priority" },
};

const AIInsights: React.FC = () => {
  const [data, setData] = useState<InsightsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const uid = getUID();
        const res = await axios.get(`http://localhost:8000/insights/insights?uid=${uid}`);
        setData(res.data);
      } catch (err) {
        setError("Failed to fetch insights. Make sure the backend is running.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchInsights();
  }, []);

  if (loading)
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-3">
        <div className="w-10 h-10 border-4 border-violet-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-gray-500 text-sm">Analyzing your transaction data...</p>
      </div>
    );

  if (error)
    return <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-6">{error}</div>;

  if (!data || data.total_revenue === 0)
    return <p className="text-gray-500">No insights available yet. Upload a file first.</p>;

  const summaryCards = [
    { icon: "📈", label: "Sales Trend",     value: data.sales_trend },
    { icon: "💰", label: "Profit Status",   value: data.profit_status },
    { icon: "⚠️", label: "Risk Level",      value: data.risk },
    { icon: "🔥", label: "Top Product",     value: data.top_product },
    { icon: "🏆", label: "Top Branch",      value: data.top_branch },
    { icon: "💳", label: "Top Payment",     value: data.top_payment },
    { icon: "💵", label: "Total Revenue",   value: `$${data.total_revenue.toLocaleString()}` },
    { icon: "🧾", label: "Avg Order Value", value: `$${data.avg_order_value.toFixed(2)}` },
  ];

  return (
  <div className="max-h-screen bg-white-100 py-8 px-6">
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-800">AI Insights</h1>
        <p className="text-gray-500 mt-1">Smart analysis based on your uploaded transaction data</p>
      </div>

      {/* Summary Banner */}
      {data.ai_summary && (
        <div className="bg-violet-50 border border-violet-200 rounded-2xl p-6 mb-8 flex gap-4">
          <span className="text-3xl shrink-0">🤖</span>
          <div>
            <p className="text-sm font-semibold text-violet-700 mb-1">Business Summary</p>
            <p className="text-gray-700 text-sm leading-relaxed">{data.ai_summary}</p>
          </div>
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {summaryCards.map((card, idx) => (
          <div key={idx} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-2xl mb-2">{card.icon}</div>
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">{card.label}</p>
            <p className="font-semibold text-gray-800 text-sm">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Detailed Insights */}
      {data.insights.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">📊 Detailed Insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.insights.map((insight, idx) => {
              const s = typeStyle[insight.type] || typeStyle.neutral;
              return (
                <div key={idx} className={`border rounded-2xl p-5 ${s.card}`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span>{s.icon}</span>
                      <p className="font-semibold text-gray-800 text-sm">{insight.title}</p>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${s.badge}`}>
                      {insight.type}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{insight.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Suggestions */}
      {data.suggestions.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">🎯 Actionable Suggestions</h2>
          <div className="space-y-3">
            {[...data.suggestions]
              .sort((a, b) => ({ high: 0, medium: 1, low: 2 }[a.priority] - { high: 0, medium: 1, low: 2 }[b.priority]))
              .map((s, idx) => {
                const ps = priorityStyle[s.priority] || priorityStyle.low;
                return (
                  <div key={idx} className={`border rounded-2xl p-5 flex gap-4 ${ps.card}`}>
                    <div className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${ps.badge}`}>
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-semibold text-gray-800 text-sm">{s.title}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${ps.badge}`}>
                          {ps.label}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">{s.detail}</p>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* Forecast Chart */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
        <h2 className="font-semibold text-gray-800 mb-1">📈 Sales Forecast</h2>
        <p className="text-xs text-gray-400 mb-4">Predicted revenue for upcoming months</p>
        {data.future_dates.length > 0 ? (
          <div style={{ height: "260px" }}>
            <Line
              data={{
                labels: data.future_dates,
                datasets: [{
                  label: "Predicted Sales",
                  data: data.future_sales,
                  borderColor: "#7C3AED",
                  backgroundColor: "#7C3AED22",
                  tension: 0.4,
                  fill: true,
                  pointRadius: 5,
                  pointBackgroundColor: "#7C3AED",
                }],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: "top" } },
                scales: { y: { ticks: { callback: (v) => `$${Number(v).toLocaleString()}` } } },
              }}
            />
          </div>
        ) : (
          <div className="h-40 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 text-sm">
            No forecast data available yet
          </div>
        )}
        </div>
      </div>
    </div>
  );
};

export default AIInsights;