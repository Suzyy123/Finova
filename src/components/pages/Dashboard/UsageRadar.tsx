import React, { useEffect, useState } from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts';
import { FiEye } from 'react-icons/fi';
import axios from 'axios';
import { getUID } from '../../utils/GetUID';

interface RadarEntry {
  category: string;
  CurrentMonth: number;
  LastMonth: number;
  fullMark: number;
}

const UsageRadar = () => {
  const [data, setData] = useState<RadarEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRadar = async () => {
      try {
      const uid = getUID();
      const res = await axios.get(`http://localhost:8000/radar/radar?uid=${uid}`);
        setData(res.data.radar);
      } catch (err) {
        setError('Failed to load radar data.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRadar();
  }, []);

  // Find the max fullMark across all entries for a unified radius axis domain
  const maxMark = data.length > 0 ? Math.max(...data.map((d) => d.fullMark)) : 150000;

  return (
    <div className="col-span-4 overflow-hidden rounded border border-stone-300">
      <div className="p-4">
        <h3 className="flex items-center gap-1.5 font-medium">
          <FiEye /> Supermarket Financial Overview
        </h3>
      </div>

      <div className="h-64 px-4">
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
              No data yet — upload a file first.
            </p>
          </div>
        )}

        {!loading && !error && data.length > 0 && (
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
              <PolarGrid />
              <PolarAngleAxis
                dataKey="category"
                tick={{ fontSize: 12, fontWeight: 600 }}
              />
              <PolarRadiusAxis
                angle={30}
                domain={[0, maxMark]}
                tickFormatter={(v) =>
                  v >= 1000 ? `$${(v / 1000).toFixed(0)}k` : `${v}`
                }
                tick={{ fontSize: 10 }}
              />
              <Tooltip
                formatter={(value: number, name: string) => [
                  value >= 1000
                    ? `$${value.toLocaleString()}`
                    : `${value}`,
                  name,
                ]}
              />
              <Legend />
              <Radar
                name="Current Period"
                dataKey="CurrentMonth"
                stroke="#8884d8"
                fill="#8884d8"
                fillOpacity={0.6}
              />
              <Radar
                name="Previous Period"
                dataKey="LastMonth"
                stroke="#82ca9d"
                fill="#82ca9d"
                fillOpacity={0.6}
              />
            </RadarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default UsageRadar;