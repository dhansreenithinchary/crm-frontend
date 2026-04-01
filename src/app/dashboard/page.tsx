"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import dynamic from "next/dynamic";

// 🔥 FIX HYDRATION ERROR
const Calendar = dynamic(() => import("react-calendar"), { ssr: false });
import "react-calendar/dist/Calendar.css";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
} from "recharts";

// 🔥 CARD
const Card = ({ title, value, color }: any) => (
  <div className="bg-gradient-to-br from-[#121212] to-[#0a0a0a] p-4 rounded-xl border border-[#1f1f1f] hover:shadow-lg transition">
    <p className="text-gray-400 text-xs">{title}</p>
    <h2 className={`text-2xl font-bold mt-1 ${color}`}>
      {value}
    </h2>
  </div>
);

export default function Dashboard() {
  const [data, setData] = useState<any>({});
  const [analytics, setAnalytics] = useState<any>({});
  const [range, setRange] = useState<any>(null);

  const [startDate, setStartDate] = useState<any>(null);
  const [endDate, setEndDate] = useState<any>(null);

  // 🔥 FETCH
  const fetchAll = async () => {
    const params: any = {};

    if (startDate) {
      params.startDate = new Date(startDate).toISOString();
    }

    if (endDate) {
      params.endDate = new Date(endDate).toISOString();
    }

    const [d, a] = await Promise.all([
      axios.get("http://localhost:5000/api/dashboard", { params }),
      axios.get("http://localhost:5000/api/dashboard/analytics", { params }),
    ]);

    setData(d.data);
    setAnalytics(a.data);
  };

  useEffect(() => {
    fetchAll();
  }, [startDate, endDate]);

  return (
    <div className="grid lg:grid-cols-4 gap-6">

      {/* 🔥 LEFT SIDE */}
      <div className="lg:col-span-3 flex flex-col gap-6">

        {/* 📊 STATS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card title="Total Leads" value={data.total || 0} />
          <Card title="Called" value={data.called || 0} color="text-green-400" />
          <Card title="Not Called" value={data.notCalled || 0} color="text-red-400" />
          <Card title="Interested" value={data.interested || 0} color="text-yellow-400" />
        </div>

        {/* 📈📊 CHARTS */}
        <div className="grid md:grid-cols-2 gap-4">

          {/* 📈 TREND */}
          <div className="bg-[#121212] p-4 rounded-xl border border-[#1f1f1f]">
            <h2 className="text-[#D4AF37] mb-3 text-sm font-semibold">
              Interested Leads Trend
            </h2>

            <ResponsiveContainer width="100%" height={250}>
              <LineChart
                data={analytics.trend || []}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <CartesianGrid stroke="#1f1f1f" />

                <XAxis
                  dataKey="date"
                  stroke="#888"
                  tick={{ fontSize: 12 }}
                />

                <YAxis
                  stroke="#888"
                  tick={{ fontSize: 12 }}
                  width={30}
                />

                <Tooltip />

                <Line
                  dataKey="leads"
                  stroke="#D4AF37"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* 📊 RESPONSE */}
          <div className="bg-[#121212] p-4 rounded-xl border border-[#1f1f1f]">
            <h2 className="text-[#D4AF37] mb-3 text-sm font-semibold">
              Response Breakdown
            </h2>

            <ResponsiveContainer width="100%" height={250}>
              <BarChart
                data={analytics.response || []}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <CartesianGrid stroke="#1f1f1f" />

                <XAxis
                  dataKey="name"
                  stroke="#888"
                  tick={{ fontSize: 12 }}
                />

                <YAxis
                  stroke="#888"
                  tick={{ fontSize: 12 }}
                  width={30}
                />

                <Tooltip />

                <Bar
                  dataKey="value"
                  fill="#D4AF37"
                  radius={[6, 6, 0, 0]}
                  barSize={30}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>

      </div>

      {/* 🔥 RIGHT SIDEBAR */}
      <div className="bg-[#121212] p-4 rounded-xl border border-[#1f1f1f] calendar-dark">
        <h2 className="text-[#D4AF37] mb-3 text-sm font-semibold">
          Filter by Date
        </h2>

        <Calendar
          locale="en-IN"
          selectRange={true}
          value={range}
          onChange={(value: any) => {
            setRange(value);

            if (Array.isArray(value)) {
              setStartDate(value[0]);
              setEndDate(value[1]);
            } else {
              setStartDate(value);
              setEndDate(value);
            }
          }}
        />
      </div>

    </div>
  );
}