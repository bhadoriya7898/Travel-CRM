import React, { useEffect, useState } from "react";
import Button from "../../ui/Button";
import { CiSearch } from "react-icons/ci";
import TableLayout from "../../../layout/TableLayout";
import { RiEditLine } from "react-icons/ri";
import {
  AddDestination,
  EditDestination,
} from "./AdminSettingSubComponents/DestinationComponents";
import axiosInstance from "../../../utils/axiosInstance";
import BranchSelector from "../../ui/BranchSelector";
import { LuFileDown, LuFileInput, LuFileOutput } from "react-icons/lu";
import ExcelUpload from "../../minorComponent/ExcelUpload";
import { TablePagination } from "../../majorComponent/Pagination";
import usePagination from "../../../hooks/usePagination";
import ImportExport from "../../header/ImportExport";
import AdminSettingHeader from "../AdminSettingHeader";

const Destinations = () => {
  const [selectedBranch, setSelectedBranch] = useState();
  const [destinations, setDestinations] = useState([]);
  const [filteredDestinations, setFilteredDestinations] = useState([]);
  const [addDestination, setAddDestination] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState();
  const [editDestination, setEditDestination] = useState(false);
  const [importFile, setImportFile] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchDestinationDetails = async () => {
    try {
      console.log("Fetching Destinations for Branch:", selectedBranch);
      const url = selectedBranch
        ? `admin-settings/destination/get/${selectedBranch._id}`
        : "admin-settings/destination/get";
      console.log("Fetching URL:", url);
      
      const { data } = await axiosInstance.get(url);
      console.log("API Response Data:", data);

      if (data.success) {
        setDestinations(data.destinations);
      }
    } catch (error) {
      console.log("Error fetching destinations:", error);
    }
  };

  useEffect(() => {
    console.log("Effect triggered. Branch:", selectedBranch, "Destinations:", destinations);
    fetchDestinationDetails();
  }, [selectedBranch]);

  const filterByBranch = () => {
    let filtered = destinations;

    // Filter by search text (companyName or supplierName)
    if (searchQuery.trim()) {
      const lower = searchQuery.toLowerCase();
      filtered = filtered.filter((item) =>
        item.name?.toLowerCase().includes(lower)
      );
    }

    setFilteredDestinations(filtered);
  };



  useEffect(() => {
    filterByBranch();
  }, [selectedBranch, destinations, searchQuery]);

  const { currentPage, totalPages, currentData, goToPage } = usePagination(
    filteredDestinations,
    10
  );

  const tbColumns = [
    { key: "name", label: "Destination" },
    { key: "Edit", label: "Edit" },
  ];

  return (
    <>
      <div className="flex w-full flex-col  gap-[35px] rounded-[20px] border-1 border-border-color p-[10px] bg-white">
        <AdminSettingHeader
          title="Destination"
          searchQuery={searchQuery}
          onSearchChange={(e) => setSearchQuery(e.target.value)}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
          onAddClick={() => setAddDestination(true)}
        />
        <ImportExport
          onImportClick={() => setImportFile(true)}
          downloadName={"Destination_Formate.xlsx"}
          downloadSrc={"../../../assets/FormateFile/destination_schema.xlsx"}
        />
        <TableLayout columns={tbColumns}>
          {currentData?.map((row) => (
            <tr key={row.id} className="h-[30px]  rounded-lg ">
              {tbColumns.map((col) => (
                <td
                  key={col.key}
                  className="text-sm text-text-primary align-top"
                >
                  {/* Conditional rendering */}
                  {col.key === "Status" ? (
                    <Button
                      className={`!py-[5px]  ${
                        row.Status === "Active"
                          ? "bg-primary text-white"
                          : "bg-primary/50 text-white"
                      }`}
                    >
                      {row.Status}
                    </Button>
                  ) : (
                    row[col.key]
                  )}

                  {col.key === "Edit" && (
                    <Button
                      onClick={() => {
                        setSelectedDestination(row);
                        setEditDestination(true);
                      }}
                      className="bg-white"
                    >
                      <RiEditLine />
                    </Button>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </TableLayout>
      </div>

      {importFile && (
        <ExcelUpload
          uploadPath={"/admin-settings/destination/create/excel/"}
          refetchDetails={fetchDestinationDetails}
          onChange={() => setImportFile(false)}
          branch={selectedBranch._id}
        />
      )}
      {addDestination && (
        <AddDestination
          fetchDestinationDetails={fetchDestinationDetails}
          onChange={() => setAddDestination(false)}
          branch={selectedBranch._id}
        />
      )}
      {editDestination && (
        <EditDestination
          fetchDestinationDetails={fetchDestinationDetails}
          onChange={() => setEditDestination(false)}
          branch={selectedBranch._id}
          data={selectedDestination}
        />
      )}
      <TablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        totalRecords={filteredDestinations?.length}
      />
    </>
  );
};

export default Destinations;
