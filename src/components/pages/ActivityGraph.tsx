"use client";

import React, { useEffect, useState } from "react";
import { FiActivity } from "react-icons/fi";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import axios from "axios";
import { getUID } from "../utils/GetUID";


interface MonthlyEntry {
  name: string;
  Revenue: number;
  Profit: number;
}

export const ActivityGraph = () => {
  const [data, setData] = useState<MonthlyEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
 

  useEffect(() => {
    const fetchActivity = async () => {
      try {
        const uid = getUID();
        const res = await axios.get(`http://localhost:8000/activity/monthly?uid=${uid}`);
        setData(res.data.activity);
      } catch (err) {
        setError("Failed to load activity data.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchActivity();
  }, []);

  return (
    <div className="col-span-8 rounded border border-stone-300">
      {/* Header */}
      <div className="p-4 border-b border-stone-200 flex items-center justify-between">
        <h3 className="flex items-center gap-1.5 font-medium">
          <FiActivity /> Activity
        </h3>
        {!loading && !error && data.length > 0 && (
          <div className="flex items-center gap-4 text-xs text-stone-500">
            <span className="flex items-center gap-1">
              <span className="inline-block w-3 h-0.5 bg-[#8884d8]" /> Revenue
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block w-3 h-0.5 bg-[#82ca9d]" /> Profit
            </span>
          </div>
        )}
      </div>

      {/* Chart */}
      <div className="h-80 p-4">
        {loading && (
          <div className="flex items-center justify-center h-full">
            <div className="w-8 h-8 border-4 border-violet-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {error && (
          <div className="flex items-center justify-center h-full">
            <p className="text-red-500 text-sm">{error}</p>
          </div>
        )}

        {!loading && !error && data.length === 0 && (
          <div className="flex items-center justify-center h-full">
            <p className="text-stone-400 text-sm">
              No activity data yet — upload a file to get started.
            </p>
          </div>
        )}

        {!loading && !error && data.length > 0 && (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 12 }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) =>
                  v >= 1000 ? `$${(v / 1000).toFixed(0)}k` : `$${v}`
                }
              />
              <Tooltip
                formatter={(value: number, name: string) => [
                  `$${value.toLocaleString()}`,
                  name,
                ]}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="Revenue"
                stroke="#8884d8"
                strokeWidth={2}
                activeDot={{ r: 6 }}
                dot={{ r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="Profit"
                stroke="#82ca9d"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};