

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useContext } from "react";
import { DashboardContext } from "../context/dashboardContext";


const SalesChart = () => {
  const { salesData } = useContext(DashboardContext); 

  return (
    <div className="bg-white p-5 rounded-2xl shadow h-75"> 
      <h2 className="text-lg font-semibold mb-4">Sales Overview</h2>

      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={salesData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="sales"
            stroke="#6366f1"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesChart;

