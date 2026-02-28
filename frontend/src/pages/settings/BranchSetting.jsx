import { useEffect, useMemo, useState } from "react";
import { CiSearch } from "react-icons/ci";
import { RiEditLine } from "react-icons/ri";
import { TablePagination } from "../../components/majorComponent/Pagination.jsx";
import Button from "../../components/ui/Button.jsx";
import {
  AddBranch,
  EditBranch,
} from "../../components/SettingsComponents/BranchComponent.jsx.jsx";
import usePagination from "../../hooks/usePagination.js";
import TableLayout from "../../layout/TableLayout.jsx";
import axiosInstance from "../../utils/axiosInstance.js";
import formatDate from "../../utils/formateDate.js";

const BranchSetting = () => {
  const [addBranch, setAddBranch] = useState(false);
  const [editBranch, setEditBranch] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState();
  const [branchesDetails, setBranchesDetails] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchBranchesDetails = async () => {
      try {
        const res = await axiosInstance.get("/branches/get");
        setBranchesDetails(res.data.branches || []);
      } catch (error) {
        console.error("Error fetching branches:", error);
      }
    };

    fetchBranchesDetails();
  }, [addBranch, editBranch]);

  // 🔎 Search Filter
  const filteredBranches = useMemo(() => {
    if (!search) return branchesDetails;
    return branchesDetails.filter((branch) =>
      branch.name?.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, branchesDetails]);

  const tbColumns = [
    { key: "name", label: "Branch" },
    { key: "destination", label: "Destination" },
    { key: "status", label: "Status" },
    { key: "editedBy", label: "By" },
    { key: "updatedAt", label: "Date" },
    { key: "Edit", label: "Edit" },
  ];

  const { currentPage, totalPages, currentData, goToPage } =
    usePagination(filteredBranches, 10);

  return (
    <>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 w-full">
        <h1 className="font-outfit font-semibold text-xl md:text-2xl text-text-primary">
          Branch
        </h1>

        {/* Search */}
        <div className="flex items-center w-full md:w-[300px] border border-border-color rounded-lg px-3 py-2">
          <CiSearch className="size-[20px] mr-2 text-gray-500" />
          <input
            type="text"
            placeholder="Search By Name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full outline-none border-none text-sm"
          />
        </div>

        {/* Add Button */}
        <Button
          onClick={() => setAddBranch(true)}
          className="bg-primary text-white w-full md:w-auto"
        >
          Add Branch
        </Button>
      </div>

      {/* Table */}
      <div className="mt-6">
        <TableLayout columns={tbColumns}>
          {currentData.map((row) => (
            <tr key={row._id} className="capitalize">
              {tbColumns.map((col) => (
                <td
                  key={col.key}
                  className="text-sm text-text-primary align-top"
                >
                  {col.key === "status" ? (
                    <Button
                      className={`!py-[5px] capitalize ${row.status === "active"
                          ? "bg-primary text-white"
                          : "bg-primary/50 text-white"
                        }`}
                    >
                      {row.status}
                    </Button>
                  ) : col.key === "updatedAt" ? (
                    formatDate(row.updatedAt)
                  ) : col.key === "Edit" ? (
                    <Button
                      className="bg-white"
                      onClick={() => {
                        setSelectedBranch(row);
                        setEditBranch(true);
                      }}
                    >
                      <RiEditLine />
                    </Button>
                  ) : (
                    row[col.key]
                  )}
                </td>
              ))}
            </tr>
          ))}
        </TableLayout>
      </div>

      {/* Modals */}
      {addBranch && <AddBranch onChange={() => setAddBranch(false)} />}
      {editBranch && (
        <EditBranch
          data={selectedBranch}
          onChange={() => setEditBranch(false)}
        />
      )}

      {/* Pagination */}
      <div className="mt-6">
        <TablePagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={goToPage}
          totalRecords={filteredBranches.length}
        />
      </div>
    </>
  );
};

export default BranchSetting;