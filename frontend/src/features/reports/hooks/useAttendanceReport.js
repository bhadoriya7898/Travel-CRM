import { useEffect, useState } from "react";
import axiosInstance from "../../../utils/axiosInstance";

export const useAttendanceReport = () => {
  const [attendanceReport, setAttendanceReport] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState();
  const [filteredBranches, setFilteredBranches] = useState([]);

  const fetchAttendanceReport = async (range = "today") => {
    try {
      const res = await axiosInstance.get(
        `/reports/attendace/get?range=${range}`
      );
      if (res.data.success) {
        setAttendanceReport(res.data.attendanceReports);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAttendanceReport();
  }, []);

  useEffect(() => {
    if (!attendanceReport) {
      setFilteredBranches([]);
      return;
    }
    if (!selectedBranch?._id) {
      setFilteredBranches(attendanceReport);
      return;
    }

    const filtered = attendanceReport.filter(
      ({ branch }) => branch?._id === selectedBranch._id
    );
    setFilteredBranches(filtered);
  }, [attendanceReport, selectedBranch]);

  return {
    attendanceReport,
    filteredBranches,
    selectedBranch,
    setSelectedBranch,
    fetchAttendanceReport,
  };
};
