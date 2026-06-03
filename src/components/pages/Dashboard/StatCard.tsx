import React, { useEffect, useState } from 'react';
import { FiTrendingUp, FiTrendingDown } from "react-icons/fi";
import axios from 'axios';
import { getUID } from '../../utils/GetUID';


interface StatsData {
  gross_revenue: number;
  net_profit: number;
  expenses: number;
  revenue_change: number;
  expenses_change: number;
  profit_change: number;
}

export const StatCard = () => {
  const [stats, setStats] = useState<StatsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  

  useEffect(() => {
    const fetchStats = async () => {
      try {
      const uid = getUID();
      const res = await axios.get(`http://localhost:8000/stats/summary?uid=${uid}`);
        setStats(res.data);
      } catch (err) {
        setError('Failed to load stats.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading)
    return (
      <>
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="p-4 col-span-4 rounded border border-stone-300 bg-white animate-pulse h-32"
          />
        ))}
      </>
    );

  if (error)
    return (
      <div className="col-span-12 text-red-500 text-sm p-4 bg-red-50 rounded border border-red-200">
        {error}
      </div>
    );

  return (
    <>
      <Card
        title="Gross Revenue"
        value={`$${stats?.gross_revenue.toLocaleString() ?? '0'}`}
        pillText={`${Math.abs(stats?.revenue_change ?? 0)}%`}
        trend={( stats?.revenue_change ?? 0) >= 0 ? 'up' : 'down'}
        period="Based on all uploaded data"
      />
      <Card
        title="Net Profit"
        value={`$${stats?.net_profit.toLocaleString() ?? '0'}`}
        pillText={`${Math.abs(stats?.profit_change ?? 0)}%`}
        trend={(stats?.profit_change ?? 0) >= 0 ? 'up' : 'down'}
        period="Based on all uploaded data"
      />
      <Card
        title="Expenses"
        value={`$${stats?.expenses.toLocaleString() ?? '0'}`}
        pillText={`${Math.abs(stats?.expenses_change ?? 0)}%`}
        trend={(stats?.expenses_change ?? 0) >= 0 ? 'up' : 'down'}
        period="Based on all uploaded data"
      />
    </>
  );
};

const Card = ({
  title,
  value,
  pillText,
  trend,
  period,
}: {
  title?: string;
  value?: string;
  pillText?: string;
  trend?: 'up' | 'down';
  period?: string;
}) => {
  return (
    <div className="p-4 bg-white col-span-4 rounded border border-stone-300">
      <div className="flex mb-8 items-start justify-between">
        <div>
          <h3 className="text-black text-lg font-bold">{title}</h3>
          <p className="text-stone-800 text-2xl font-semibold">{value}</p>
        </div>
        <span
          className={`px-2 py-1 rounded text-xs flex items-center gap-1 font-medium ${
            trend === 'up'
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}
        >
          {trend === 'up' ? <FiTrendingUp /> : <FiTrendingDown />} {pillText}
        </span>
      </div>
      <p className="text-xs text-stone-500">{period}</p>
    </div>
  );
};