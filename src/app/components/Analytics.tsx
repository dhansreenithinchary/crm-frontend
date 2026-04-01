"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

export default function Analytics({ leads }: any) {

  // 📊 GROUP BY DATE
  const grouped = leads.reduce((acc: any, lead: any) => {
    const date = new Date(lead.createdAt).toLocaleDateString();

    if (!acc[date]) {
      acc[date] = { date, leads: 0, called: 0 };
    }

    acc[date].leads += 1;
    if (lead.called) acc[date].called += 1;

    return acc;
  }, {});

  const chartData = Object.values(grouped);

  // 📊 STATUS DATA
  const statusData = [
    {
      name: "Called",
      value: leads.filter((l: any) => l.called).length,
    },
    {
      name: "Not Called",
      value: leads.filter((l: any) => !l.called).length,
    },
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6 mb-6">

      {/* 📈 LEADS TREND */}
      <div className="bg-[#121212] p-5 rounded-xl border border-[#1f1f1f]">
        <h3 className="mb-4 text-lg text-[#D4AF37]">
          Leads Trend
        </h3>

        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={chartData}>
            <XAxis dataKey="date" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip />
            <Line type="monotone" dataKey="leads" stroke="#D4AF37" />
            <Line type="monotone" dataKey="called" stroke="#00ff88" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 📊 CALL STATUS */}
      <div className="bg-[#121212] p-5 rounded-xl border border-[#1f1f1f]">
        <h3 className="mb-4 text-lg text-[#D4AF37]">
          Call Status
        </h3>

        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={statusData}>
            <XAxis dataKey="name" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip />
            <Bar dataKey="value" fill="#D4AF37" />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}