import { useState } from "react";
import * as XLSX from "xlsx";
import Button from "../ui/Button";
import { FiDownload } from "react-icons/fi";

const ExportToExcel = ({
  data = [],
  columns = [],
  fileName = "report",
  summaryData = [],
  summaryTitle = "Report Summary",
  loading = false,
  disabled = false,
  className = "",
  buttonText = "Export",
  buttonIcon = true,
}) => {
  const [isExporting, setIsExporting] = useState(false);

  const exportToExcel = async () => {
    if (!data || data.length === 0) {
      alert("No data available to export");
      return;
    }

    try {
      setIsExporting(true);

      const workbook = XLSX.utils.book_new();

      if (columns && columns.length > 0) {
        const headerRow = columns.map((col) => col.label);
        const dataRows = data.map((row) =>
          columns.map((col) => {
            const value = row[col.key];
            return value !== undefined && value !== null ? value : "";
          })
        );

        const sheetData = [headerRow, ...dataRows];

        const dataSheet = XLSX.utils.aoa_to_sheet(sheetData);

        const colWidths = columns.map((col) => ({
          wch: Math.max(col.label.length, 15),
        }));
        dataSheet["!cols"] = colWidths;

        XLSX.utils.book_append_sheet(workbook, dataSheet, "Report Data");
      }

      if (summaryData && summaryData.length > 0) {
        const summaryRows = [
          [summaryTitle],
          [],
          ...summaryData.map((item) => [item.label, item.count]),
          [],
        ];

        const summarySheet = XLSX.utils.aoa_to_sheet(summaryRows);
        summarySheet["!cols"] = [{ wch: 20 }, { wch: 15 }];

        XLSX.utils.book_append_sheet(workbook, summarySheet, "Summary");
      }

      const timestamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      const finalFileName = `${fileName}_${timestamp}.xlsx`;

      XLSX.writeFile(workbook, finalFileName);

      setIsExporting(false);
    } catch (error) {
      console.error("Error exporting to Excel:", error);
      alert("Error exporting file. Please try again.");
      setIsExporting(false);
    }
  };

  return (
    <Button
      onClick={exportToExcel}
      loading={isExporting || loading}
      disabled={disabled || !data || data.length === 0}
      className={`flex items-center gap-2 ${className}`}
      type="button"
    >
      {buttonIcon && <FiDownload />}
      {buttonText}
    </Button>
  );
};

export default ExportToExcel;
