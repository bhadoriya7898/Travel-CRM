/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";
import { RiEditLine } from "react-icons/ri";
import TableLayout from "../../../layout/TableLayout";
import Button from "../../ui/Button";
import {
  AddDayItinerary,
  EditDayItinerary,
} from "./AdminSettingSubComponents/DayItineraryComponents";
import { LuFileDown, LuFileInput, LuFileOutput } from "react-icons/lu";
import usePagination from "../../../hooks/usePagination";
import axiosInstance from "../../../utils/axiosInstance";
import formatDate from "../../../utils/formateDate";
import { TablePagination } from "../../majorComponent/Pagination";
import BranchSelector from "../../ui/BranchSelector";
import ExcelUpload from "../../minorComponent/ExcelUpload";
import { toast } from "react-toastify";

const DayItinerary = () => {
  const [addDayItinerary, setAddDayItinerary] = useState(false);
  const [editDayItinerary, setEditDayItinerary] = useState(false);
  const [editDayItineraryData, setEditDayItineraryData] = useState();
  const [dayItineraryDetails, setDayItineraryDetails] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [filteredBraches, setFilteredBraches] = useState([]);
  const [importFile, setImportFile] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchDayItineraryDetails = async () => {
    try {
      const { data } = await axiosInstance.get(
        "admin-settings/day-itinerary/get"
      );
      if (!data.success) {
        toast.error("Failed to get day itinerary");
        return;
      }
      if (data.itineraries.length > 0) {
        setDayItineraryDetails(data.itineraries);
        setSelectedBranch(
          selectedBranch ? selectedBranch : data.itineraries[0].branch
        );
      }
    } catch (error) {
      console.error("Error fetching users:", error);
      toast.error("Failed to get day itinerary");
    }
  };

  const filterByBranch = () => {
    let filtered = dayItineraryDetails;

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
        item.title?.toLowerCase().includes(lower)
      );
    }

    setFilteredBraches(filtered);
  };

  useEffect(() => {
    fetchDayItineraryDetails();
  }, [selectedBranch]);

  useEffect(() => {
    filterByBranch();
  }, [selectedBranch, dayItineraryDetails, searchQuery]);

  const { currentPage, totalPages, currentData, goToPage } = usePagination(
    filteredBraches,
    10
  );

  const tbColumns = [
    { key: "Icon", label: "" },
    { key: "title", label: "Name" },
    { key: "destination", label: "Destination " },
    { key: "details", label: "Detail " },
    { key: "status", label: "Status" },
    { key: "addBy", label: "By" },
    { key: "Date", label: "Date" },
    { key: "Edit", label: "Edit" },
  ];

  return (
    <>
      <div className="flex w-full flex-col  gap-[35px] rounded-[20px] border-1 border-border-color p-[10px] bg-white">
        <div className="flex flex-row justify-between w-full flex-wrap gap-[10px]">
          <h1 className="text-text-primary font-medium font-outfit text-[32px]">
            Day Itinerary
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
              filterByBranch={filterByBranch}
            />
            <Button
              onClick={() => setAddDayItinerary(true)}
              className="bg-primary text-white"
            >
              Add DayItinerary
            </Button>
          </span>
        </div>

        <div className="w-full flex items-center justify-between p-[10px] rounded-[20px] bg-primary/5 flex-wrap gap-[10px]">
          <Button className="border-1  border-primary text-primary">
            <a
              className="flex flex-row items-center gap-[10px]"
              download={"day_itinerary_schema.xlsx"}
              href="../../../assets/FormateFile/day_itinerary_schema.xlsx"
            >
              <LuFileDown /> Download Format
            </a>
          </Button>
          <Button
            onClick={() => setImportFile(true)}
            className="border-1 border-primary text-primary"
          >
            <LuFileOutput /> Import File
          </Button>
          <Button className="border-1 border-primary text-primary">
            <LuFileInput /> Export Data
          </Button>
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
                          src={row.image}
                          alt="icon"
                        />
                      </span>
                    ) : col.key === "Date" ? (
                      <span className="">{formatDate(row.createdAt)}</span>
                    ) : col.key === "Price" ? (
                      <span className="text-primary underline font-medium font-outfit text-[17px] cursor-pointer">
                        Update
                      </span>
                    ) : col.key === "Edit" ? (
                      <Button
                        onClick={() => {
                          setEditDayItineraryData(row);
                          setEditDayItinerary(true);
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

      {importFile && (
        <ExcelUpload
          uploadPath={"/admin-settings/day-itinerary/create/excel/"}
          refetchDetails={fetchDayItineraryDetails}
          onChange={() => setImportFile(false)}
          branch={selectedBranch._id}
        />
      )}
      {addDayItinerary && (
        <AddDayItinerary
          fetchDayItineraryDetails={fetchDayItineraryDetails}
          onChange={() => setAddDayItinerary(false)}
          branch={selectedBranch._id}
        />
      )}
      {editDayItinerary && (
        <EditDayItinerary
          fetchDayItineraryDetails={fetchDayItineraryDetails}
          data={editDayItineraryData}
          onChange={() => setEditDayItinerary(false)}
          branch={selectedBranch._id}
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

export default DayItinerary;
