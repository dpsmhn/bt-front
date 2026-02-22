import React, { useEffect, useState } from "react";
import api from "../../../lib/api";

const VendorDashboard = () => {
  const [stats, setStats] = useState({
    total_leads: 0,
    locked_leads: 0,
    completed_jobs: 0,
    reviews: 0,
  });

  const [conversionRate, setConversionRate] = useState(0);
  const [completionRate, setCompletionRate] = useState(0);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get("/vendor/dashboard-stats");

      if (res.data.status === 1) {
        const data = res.data.stats;
        setStats(data);

        const conversion =
          data.total_leads > 0
            ? ((data.locked_leads / data.total_leads) * 100).toFixed(1)
            : 0;

        const completion =
          data.locked_leads > 0
            ? ((data.completed_jobs / data.locked_leads) * 100).toFixed(1)
            : 0;

        setConversionRate(conversion);
        setCompletionRate(completion);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="space-y-8">
      {/* STATS GRID */}
      <div className="grid grid-cols-4 gap-6">
        <StatCard title="Total Leads" value={stats.total_leads} />
        <StatCard title="Locked Deals" value={stats.locked_leads} />
        <StatCard title="Completed Jobs" value={stats.completed_jobs} />
        <StatCard title="Reviews" value={stats.reviews} />
      </div>

      {/* PERFORMANCE */}
      {/* <div className="grid grid-cols-2 gap-6">
        <StatCard title="Conversion Rate" value={`${conversionRate}%`} />
        <StatCard title="Completion Rate" value={`${completionRate}%`} />
      </div> */}

      {/* STATIC INSIGHTS */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="font-semibold text-lg mb-4">Performance Insights</h3>

        <ul className="space-y-2 text-sm text-gray-600">
          <li>• Respond within 1 hour to increase win rate by 35%</li>
          <li>• Profiles with photos receive 2x more leads</li>
          <li>• Maintaining 4+ star rating increases visibility</li>
        </ul>
      </div>
    </div>
  );
};

const StatCard = ({ title, value }) => (
  <div className="bg-white p-6 rounded-lg shadow">
    <h3 className="text-sm text-gray-500">{title}</h3>
    <p className="text-3xl font-bold mt-2">{value}</p>
  </div>
);

export default VendorDashboard;
