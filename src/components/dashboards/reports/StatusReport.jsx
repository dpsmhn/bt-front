import React, { useEffect, useState } from "react";
import api from "../../../lib/api";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { Button } from "../../ui/button";

const StatusReport = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchStatus();
  }, []);

  const fetchStatus = async () => {
    const res = await api.get("/vendor/report/status");
    if (res.data.status === 1) {
      setData(res.data.data || []);
    }
  };

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Status Report");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const file = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(file, "Status_Report.xlsx");
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-semibold">Requests by Status</h2>
        <Button onClick={exportToExcel}>Export to Excel</Button>
      </div>

      <table className="w-full border text-left">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 border">Status</th>
            <th className="p-3 border">Total</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index}>
              <td className="p-3 border capitalize">{row.status}</td>
              <td className="p-3 border font-semibold">{row.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StatusReport;
