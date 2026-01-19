import { useEffect, useState } from "react";
import Button from "../../ui/Button";
import { CiSearch } from "react-icons/ci";
import TableLayout from "../../../layout/TableLayout";
import { RiEditLine } from "react-icons/ri";
// import { FaStar } from "react-icons/fa";
import {
  AddActivity,
  EditActivity,
  UpdateActivityPrice,
} from "./AdminSettingSubComponents/ActivityComponent";
import { LuFileDown, LuFileInput, LuFileOutput } from "react-icons/lu";
import ExcelUpload from "../../minorComponent/ExcelUpload";

// import { logo } from "../../../assets/images";
import axiosInstance from "../../../utils/axiosInstance";
import formatDate from "../../../utils/formateDate";
import BranchSelector from "../../ui/BranchSelector";
import usePagination from "../../../hooks/usePagination";
import { TablePagination } from "../../majorComponent/Pagination";
import BackButton from "../../ui/BackButton";
import AdminSettingHeader from "../AdminSettingHeader";
import ImportExport from "../../header/ImportExport";

const Activity = () => {
  const [addActivity, setAddActivity] = useState(false);
  const [editActivity, setEditActivity] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState({});
  const [activityDetails, setActivityDetails] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [filteredBraches, setFilteredBraches] = useState([]);
  const [importFile, setImportFile] = useState(false);
  const [updateActivityPrice, setUpdateActivityPrice] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchActivityDetails = async () => {
    try {
      const res = await axiosInstance.get("admin-settings/activity/get");
      console.log(res.data.activities);
      setActivityDetails(res.data.activities);
      setSelectedBranch(
        selectedBranch ? selectedBranch : res?.data?.activities[0]?.branch
      );
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchActivityDetails();
  }, []);

  // const filterByBranch = () => {
  //   const filterBraches = activityDetails.filter(
  //     ({ branch }) => branch?._id.toString() === selectedBranch?._id.toString()
  //   );
  //   setFilteredBraches(filterBraches);
  // };

  // useEffect(() => {
  //   filterByBranch();
  // }, [selectedBranch, activityDetails]);

  const filterByBranch = () => {
    let filtered = activityDetails;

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
      filtered = filtered.filter(
        (item) =>
          item.name?.toLowerCase().includes(lower) ||
          `${item.name} ${item.lastName}`.toLowerCase().includes(lower)
      );
    }

    setFilteredBraches(filtered);
  };

  useEffect(() => {
    filterByBranch();
  }, [selectedBranch, activityDetails, searchQuery]);

  const tbColumns = [
    { key: "Icon", label: "" },
    { key: "name", label: "Name" },
    { key: "destination", label: "Destination " },
    { key: "Price", label: "Price" },
    { key: "status", label: "Status" },
    { key: "addBy", label: "By" },
    { key: "Date", label: "Date" },
    { key: "Edit", label: "Edit" },
  ];

  const {
    currentPage,
    totalPages,
    currentData,
    goToPage,
    changeItemsPerPage,
    itemsPerPage,
    totalRecords,
  } = usePagination(filteredBraches, 10);

  return (
    <>
      <div className="flex w-full flex-col  gap-[35px] rounded-[20px] border-1 border-border-color p-[10px] bg-white">
        <AdminSettingHeader
          title="Activity"
          searchQuery={searchQuery}
          onSearchChange={(e) => setSearchQuery(e.target.value)}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
          onAddClick={() => setAddActivity(true)}
        />

        <ImportExport
          onImportClick={() => setImportFile(true)}
          downloadName={"Activity_Formate.xlsx"}
          downloadSrc={"../../../assets/FormateFile/activity_schema.xlsx"}
        />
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
                          src={row.image}
                          alt="icon"
                        />
                      </span>
                    ) : col.key === "Date" ? (
                      <span className="">{formatDate(row.createdAt)}</span>
                    ) : col.key === "Price" ? (
                      <span
                        className="text-primary underline font-medium font-outfit text-[17px] cursor-pointer"
                        onClick={() => {
                          setSelectedActivity(row);
                          setUpdateActivityPrice(true);
                        }}
                      >
                        Update
                      </span>
                    ) : col.key === "Edit" ? (
                      <Button
                        onClick={() => {
                          setSelectedActivity(row);
                          setEditActivity(true);
                        }}
                        className="bg-white"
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
      </div>

      <TablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        totalRecords={totalRecords}
        onItemsPerPageChange={changeItemsPerPage}
        itemsPerPage={itemsPerPage}
      />
      {importFile && (
        <ExcelUpload
          uploadPath={"/admin-settings/activity/create/excel/"}
          refetchDetails={fetchActivityDetails}
          onChange={() => setImportFile(false)}
          branch={selectedBranch._id}
        />
      )}
      {addActivity && (
        <AddActivity
          onChange={() => setAddActivity(false)}
          branch={selectedBranch?._id}
          reFetchDetails={fetchActivityDetails}
        />
      )}
      {editActivity && (
        <EditActivity
          onChange={() => setEditActivity(false)}
          defaultData={selectedActivity}
          branch={selectedBranch?._id}
          reFetchDetails={fetchActivityDetails}
        />
      )}
      {updateActivityPrice && (
        <UpdateActivityPrice
          reFetchDetails={fetchActivityDetails}
          onChange={() => setUpdateActivityPrice(false)}
          branch={selectedBranch._id}
          defaultData={selectedActivity}
        />
      )}
    </>
  );
};

export default Activity;
