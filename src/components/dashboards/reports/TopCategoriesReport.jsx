import React, { useEffect, useState } from "react";
import api from "../../../lib/api";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { Button } from "../../ui/button";

const TopCategoriesReport = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await api.get("/vendor/report/top-categories");
    if (res.data.status === 1) {
      setData(res.data.data || []);
    }
  };

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Top Categories");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const file = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(file, "Top_Categories_Report.xlsx");
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-semibold">Top Categories</h2>
        <Button onClick={exportToExcel}>Export to Excel</Button>
      </div>

      <table className="w-full border text-left">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 border">Category ID</th>
            <th className="p-3 border">Total Requests</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index}>
              <td className="p-3 border">{row.category_name}</td>
              <td className="p-3 border font-semibold">{row.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TopCategoriesReport;
