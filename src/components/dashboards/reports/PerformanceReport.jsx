import React, { useEffect, useState } from "react";
import api from "../../../lib/api";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { Button } from "../../ui/button";

const PerformanceReport = () => {
  const [data, setData] = useState({});

  useEffect(() => {
    fetchPerformance();
  }, []);

  const fetchPerformance = async () => {
    const res = await api.get("/vendor/report/performance");
    if (res.data.status === 1) {
      setData(res.data.data || {});
    }
  };

  const exportToExcel = () => {
    const formattedData = [
      { Metric: "Locked Deals", Value: data.locked || 0 },
      { Metric: "Completed Jobs", Value: data.completed || 0 },
      { Metric: "Total Reviews", Value: data.reviews || 0 },
    //   { Metric: "Completion Rate", Value: `${data.completion_rate || 0}%` },
    ];

    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Performance");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const file = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(file, "Performance_Report.xlsx");
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-semibold">Vendor Performance</h2>
        <Button onClick={exportToExcel}>Export to Excel</Button>
      </div>

      <table className="w-full border text-left">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 border">Metric</th>
            <th className="p-3 border">Value</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="p-3 border">Locked Deals</td>
            <td className="p-3 border">{data.locked || 0}</td>
          </tr>
          <tr>
            <td className="p-3 border">Completed Jobs</td>
            <td className="p-3 border">{data.completed || 0}</td>
          </tr>
          <tr>
            <td className="p-3 border">Total Reviews</td>
            <td className="p-3 border">{data.reviews || 0}</td>
          </tr>
          {/* <tr>
            <td className="p-3 border">Completion Rate</td>
            <td className="p-3 border">{data.completion_rate || 0}%</td>
          </tr> */}
        </tbody>
      </table>
    </div>
  );
};

export default PerformanceReport;
