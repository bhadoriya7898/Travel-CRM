import { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";
import { RiEditLine } from "react-icons/ri";
import usePagination from "../../../hooks/usePagination";
import TableLayout from "../../../layout/TableLayout";
import axiosInstance from "../../../utils/axiosInstance";
import formatDate from "../../../utils/formateDate";
import { TablePagination } from "../../majorComponent/Pagination";
import BranchSelector from "../../ui/BranchSelector";
import Button from "../../ui/Button";
import {
  AddLeadSource,
  EditLeadSource,
} from "./AdminSettingSubComponents/LeadSourceComponent";
import AdminSettingHeader from "../AdminSettingHeader";

const LeadSource = () => {
  const [addLeadSource, setAddLeadSource] = useState(false);
  const [editLeadSource, setEditLeadSource] = useState(false);
  const [selectedLeadSource, setSelectedLeadSource] = useState({});
  const [leadSourceDetails, setLeadSourceDetails] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [filteredBraches, setFilteredBraches] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const { currentPage, totalPages, currentData, goToPage } = usePagination(
    filteredBraches,
    10
  );
  const fetchLeadSource = async () => {
    try {
      const res = await axiosInstance.get("admin-settings/lead-source/get");
      console.log(res.data);
      setLeadSourceDetails(res.data.leadSources);
      setSelectedBranch(
        selectedBranch ? selectedBranch : res.data.leadSources[0].branch
      );
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchLeadSource();
  }, []);

  const filterByBranch = () => {
    let filtered = leadSourceDetails;

    // Filter by branch if selected
    if (selectedBranch?._id) {
      filtered = filtered.filter(
        ({ branch }) =>
          branch?._id?.toString() === selectedBranch._id?.toString()
      );
    }

    // Filter by search text (companyName or supplierName)
    if (searchQuery.trim()) {
      const lower = searchQuery.toLowerCase();
      filtered = filtered.filter((item) =>
        item.name?.toLowerCase().includes(lower)
      );
    }

    setFilteredBraches(filtered);
  };

  useEffect(() => {
    filterByBranch();
  }, [selectedBranch, leadSourceDetails, searchQuery]);

  const tbColumns = [
    { key: "name", label: "Name" },
    { key: "status", label: "Status" },
    { key: "addBy", label: "By" },
    { key: "Date", label: "Date" },
    { key: "Edit", label: "Edit" },
  ];

  return (
    <>
      <div className="flex w-full flex-col  gap-[35px] rounded-[20px] border-1 border-border-color p-[10px] bg-white">
        <AdminSettingHeader
          title="Lead Source"
          searchQuery={searchQuery}
          onSearchChange={(e) => setSearchQuery(e.target.value)}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
          onAddClick={() => setAddLeadSource(true)}
        />

        <TableLayout columns={tbColumns}>
          {currentData?.map((row) => (
            <tr key={row.id} className="h-[30px]  rounded-lg ">
              {tbColumns.map((col) => (
                <td
                  key={col.key}
                  className="text-sm text-text-primary align-top"
                >
                  {col.key === "status" ? (
                    <Button
                      className={`!py-[5px]  ${
                        row.status === "active"
                          ? "bg-primary text-white"
                          : "bg-primary/50 text-white"
                      }`}
                    >
                      {row.status}
                    </Button>
                  ) : col.key === "Edit" ? (
                    <Button
                      className="bg-white"
                      onClick={() => {
                        setSelectedLeadSource(row);
                        setEditLeadSource(true);
                      }}
                    >
                      <RiEditLine />
                    </Button>
                  ) : col.key === "Date" ? (
                    <span>{formatDate(row.createdAt)}</span>
                  ) : (
                    row[col.key]
                  )}
                </td>
              ))}
            </tr>
          ))}
        </TableLayout>
      </div>

      {addLeadSource && (
        <AddLeadSource
          onChange={() => setAddLeadSource(false)}
          branch={selectedBranch}
          reFetchData={fetchLeadSource}
        />
      )}
      {editLeadSource && (
        <EditLeadSource
          defaultData={selectedLeadSource}
          onChange={() => setEditLeadSource(false)}
          branch={selectedBranch}
          reFetchData={fetchLeadSource}
        />
      )}
      <TablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        totalRecords={filteredBraches?.length}
      />
    </>
  );
};

export default LeadSource;
