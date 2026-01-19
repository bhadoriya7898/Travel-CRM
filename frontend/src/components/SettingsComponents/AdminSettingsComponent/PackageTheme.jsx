import { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";
import { RiEditLine } from "react-icons/ri";
import { logo } from "../../../assets/images";
import usePagination from "../../../hooks/usePagination.js";
import TableLayout from "../../../layout/TableLayout";
import axiosInstance from "../../../utils/axiosInstance";
import formatDate from "../../../utils/formateDate.js";
import { TablePagination } from "../../majorComponent/Pagination.jsx";
import BranchSelector from "../../ui/BranchSelector";
import Button from "../../ui/Button";
import { AddPackageTheme } from "./AdminSettingSubComponents/PackageThemeComponent";
import { toast } from "react-toastify";

const PackageTheme = () => {
  const [addPackageTheme, setAddPackageTheme] = useState(false);
  const [packageThemeDetails, setPackageThemeDetails] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [filteredBraches, setFilteredBraches] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchPackageTheme = async () => {
    try {
      const { data } = await axiosInstance.get(
        "admin-settings/package-theme/get"
      );
      if (!data.success) {
        toast.error("Failed to fetch package themes.");
        return;
      }
      if (data.pckThemes.length > 0) {
        setPackageThemeDetails(data.pckThemes);
        setSelectedBranch(
          selectedBranch ? selectedBranch : data.pckThemes[0].branch
        );
      }
    } catch (error) {
      console.error("Error fetching Package theam:", error);
    }
  };

  useEffect(() => {
    fetchPackageTheme();
  }, []);

  const filterByBranch = () => {
    let filtered = packageThemeDetails;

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
  }, [selectedBranch, packageThemeDetails, searchQuery]);

  const tbColumns = [
    { key: "Icon", label: "" },
    { key: "name", label: "Name" },
    { key: "status", label: "Status" },
    { key: "addBy", label: "By" },
    { key: "Date", label: "Date" },
    { key: "Edit", label: "Edit" },
  ];
  const { currentPage, totalPages, currentData, goToPage } = usePagination(
    filteredBraches,
    10
  );

  return (
    <>
      <div className="flex w-full flex-col  gap-[35px] rounded-[20px] border-1 border-border-color p-[10px] bg-white">
        <div className="flex flex-row justify-between w-full flex-wrap gap-[10px]">
          <h1 className="text-text-primary font-medium font-outfit text-[32px]">
            Package Theme
          </h1>
          <span className="w-[296px] h-[40px]    md:flex items-center flex-row   border-1 border-border-color rounded-[10px]">
            <span className="pr-[11px]  ">
              <CiSearch className="size-[24px] " />
            </span>
            <input
              className="h-full w-full decoration-0 border-none outline-none"
              type="text"
              placeholder="Search By Name"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </span>

          <span className="flex flex-row gap-[20px] flex-wrap">
            <BranchSelector
              className="!w-[200px]"
              setSelectedBranch={setSelectedBranch}
              selectedBranch={selectedBranch}
              filterByBranch={fetchPackageTheme}
            />
            <Button
              onClick={() => setAddPackageTheme(true)}
              className="bg-primary text-white"
            >
              Add Package Theme
            </Button>
          </span>
        </div>

        <div>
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
                    ) : col.key === "Icon" ? (
                      <span className="flex flex-row gap-[3px] ">
                        <img
                          className="h-[26px] w-[26px] rounded-[5px] border-1 border-border-color"
                          src={row?.image || logo}
                          alt="icon"
                        />
                      </span>
                    ) : col.key === "Date" ? (
                      <span>{formatDate(row.createdAt)}</span>
                    ) : col.key === "Edit" ? (
                      <Button className="bg-white">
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
      </div>

      {addPackageTheme && (
        <AddPackageTheme
          onChange={() => setAddPackageTheme(false)}
          branch={selectedBranch}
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

export default PackageTheme;
