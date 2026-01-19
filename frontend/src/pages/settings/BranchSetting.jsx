import { useEffect, useState } from "react";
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

  useEffect(() => {
    const fetchBranchesDetails = async () => {
      try {
        const res = await axiosInstance.get("/branches/get");
        setBranchesDetails(res.data.branches);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    fetchBranchesDetails();
  }, [addBranch, editBranch]);

  const tbColumns = [
    { key: "name", label: "Branch" },
    { key: "destination", label: "Destination " },
    { key: "status", label: "Status" },
    { key: "editedBy", label: "By" },
    { key: "updatedAt", label: "Date" },
    { key: "Edit", label: "Edit" },
  ];

  const { currentPage, totalPages, currentData, goToPage } = usePagination(
    branchesDetails,
    10
  );

  return (
    <>
      <div className="flex flex-row justify-between w-full flex-wrap gap-[20px]">
        <h1 className="font-outfit font-semibold text-[24px] text-text-primary">
          Branch
        </h1>
        <span className="w-[296px] h-[40px]    md:flex items-center flex-row   border-1 border-border-color rounded-[10px]">
          <span className="pr-[11px]  ">
            <CiSearch className="size-[24px] " />
          </span>
          <input
            className=" h-full w-full decoration-0 border-none outline-none"
            type="text"
            placeholder="Search By Name"
          />
        </span>
        <Button
          onClick={() => setAddBranch(true)}
          className="bg-primary text-white"
        >
          Add Branch
        </Button>
      </div>

      <div>
        <TableLayout columns={tbColumns}>
          {currentData.map((row) => (
            <tr key={row._id} className="h-[30px]  rounded-lg capitalize ">
              {tbColumns.map((col) => (
                <td
                  key={col.key}
                  className="text-sm text-text-primary align-top"
                >
                  {col.key === "status" ? (
                    <Button
                      className={`!py-[5px] capitalize  ${
                        row.status === "active"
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

      {addBranch && <AddBranch onChange={() => setAddBranch(false)} />}
      {editBranch && (
        <EditBranch
          data={selectedBranch}
          onChange={() => setEditBranch(false)}
        />
      )}
      <TablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        totalRecords={branchesDetails?.length}
      />
    </>
  );
};

export default BranchSetting;
