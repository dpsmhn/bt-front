import React, { useEffect, useState } from "react";
import api from "../../../lib/api";

const CustomerDashboard = () => {
  const [stats, setStats] = useState({
    total_requests: 0,
    locked_requests: 0,
    completed_requests: 0,
    pending_requests: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get("/customer/dashboard-stats");
      if (res.data.status === 1) {
        setStats(res.data.stats);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-4 gap-6">
        <StatCard title="Total Requests" value={stats.total_requests} />
        <StatCard title="Pending" value={stats.pending_requests} />
        <StatCard title="Locked Deals" value={stats.locked_requests} />
        <StatCard title="Completed" value={stats.completed_requests} />
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="font-semibold text-lg mb-4">Helpful Tips</h3>

        <ul className="space-y-2 text-sm text-gray-600">
          <li>• Compare at least 3 vendors before locking deal</li>
          <li>• Review vendor ratings carefully</li>
          <li>• Clear communication improves project outcome</li>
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

export default CustomerDashboard;
