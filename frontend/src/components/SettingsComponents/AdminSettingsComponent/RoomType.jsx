import { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";
import { LuFileDown, LuFileInput, LuFileOutput } from "react-icons/lu";
import { RiEditLine } from "react-icons/ri";
import usePagination from "../../../hooks/usePagination";
import TableLayout from "../../../layout/TableLayout";
import axiosInstance from "../../../utils/axiosInstance";
import formatDate from "../../../utils/formateDate";
import { TablePagination } from "../../majorComponent/Pagination";
import BranchSelector from "../../ui/BranchSelector";
import Button from "../../ui/Button";
import ExcelUpload from "../../minorComponent/ExcelUpload";
import {
  AddRoomType,
  EditRoomType,
} from "./AdminSettingSubComponents/RoomTypeComponents";
import AdminSettingHeader from "../AdminSettingHeader";
import ImportExport from "../../header/ImportExport";

const RoomType = () => {
  const [addRoomType, setAddRoomType] = useState(false);
  const [editRoomType, setEditRoomType] = useState(false);
  const [selectedRoomType, setSelectedRoomType] = useState({});
  const [roomTypeDetails, setRoomTypeDetails] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [filteredBraches, setFilteredBraches] = useState([]);
  const [importFile, setImportFile] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchRoomTypeDetails = async () => {
    try {
      const res = await axiosInstance.get("admin-settings/room-type/get");
      console.log(res.data.roomTypes);
      setRoomTypeDetails(res.data.roomTypes);
      setSelectedBranch(
        selectedBranch ? selectedBranch : res?.data?.roomTypes[0]?.branch
      );
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchRoomTypeDetails();
  }, []);

  const filterByBranch = () => {
    let filtered = roomTypeDetails;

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
  }, [selectedBranch, roomTypeDetails, searchQuery]);

  const tbColumns = [
    { key: "name", label: "Room Type" },
    { key: "Edit", label: "Edit" },
  ];
  const { currentPage, totalPages, currentData, goToPage } = usePagination(
    filteredBraches,
    10
  );

  return (
    <>
      <div className="flex w-full flex-col gap-[35px] rounded-[20px] border-1 border-border-color p-[10px] bg-white min-w-0">
        <AdminSettingHeader
          title="Room Type"
          searchQuery={searchQuery}
          onSearchChange={(e) => setSearchQuery(e.target.value)}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
          onAddClick={() => setAddRoomType(true)}
        />
        <ImportExport
          onImportClick={() => setImportFile(true)}
          downloadName={"RoomType_Formate.xlsx"}
          downloadSrc={"../../../assets/FormateFile/room_type_schema.xlsx"}
        />

        <TableLayout columns={tbColumns}>
          {currentData?.map((row) => (
            <tr key={row.id} className="h-[30px] rounded-lg">
              {tbColumns.map((col) => (
                <td
                  key={col.key}
                  className="text-sm text-text-primary align-top"
                >
                  {/* Conditional rendering */}
                  {col.key === "RoomTypeName" ? (
                    <span className="">
                      {`${row.firstName} ${row.lastName} `}
                    </span>
                  ) : col.key === "createdAt" ? (
                    <span className="">{formatDate(row.createdAt)}</span>
                  ) : col.key === "Edit" ? (
                    <Button
                      className="bg-white"
                      onClick={() => {
                        setSelectedRoomType(row);
                        setEditRoomType(true);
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

      <TablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        totalRecords={filteredBraches?.length}
      />
      {importFile && (
        <ExcelUpload
          uploadPath={"/admin-settings/room-type/create/excel/"}
          refetchDetails={fetchRoomTypeDetails}
          onChange={() => setImportFile(false)}
          branch={selectedBranch._id}
        />
      )}
      {addRoomType && (
        <AddRoomType
          fetchRoomTypeDetails={fetchRoomTypeDetails}
          onChange={() => setAddRoomType(false)}
          branch={selectedBranch._id}
        />
      )}
      {editRoomType && (
        <EditRoomType
          fetchRoomTypeDetails={fetchRoomTypeDetails}
          onChange={() => setEditRoomType(false)}
          branch={selectedBranch._id}
          data={selectedRoomType}
        />
      )}
    </>
  );
};

export default RoomType;
