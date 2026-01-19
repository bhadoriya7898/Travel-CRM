import { useEffect, useState } from "react";
import axiosInstance from "../../../utils/axiosInstance";

export const useNotesReport = () => {
  const [notesReport, setNotesReport] = useState();
  const [selectedBranch, setSelectedBranch] = useState();
  const [filteredBranches, setFilteredBranches] = useState([]);

  const fetchNotesReport = async (range) => {
    try {
      const { data } = await axiosInstance.get(
        `/reports/notes/get?fromDate=${range?.fromDate || ""}&toDate=${
          range?.toDate || ""
        }`
      );
      if (data.success) {
        setNotesReport(data.notesReport);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchNotesReport({});
  }, []);

  useEffect(() => {
    if (!notesReport || !selectedBranch?._id) {
      setFilteredBranches([]);
      return;
    }
    const filteredNotes = notesReport.find(
      ({ branch }) => branch === selectedBranch?._id
    );
    setFilteredBranches(filteredNotes?.reports || []);
  }, [selectedBranch, notesReport]);

  return {
    notesReport,
    filteredBranches,
    selectedBranch,
    setSelectedBranch,
    fetchNotesReport,
  };
};
