import { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";
import { FaStar } from "react-icons/fa6";
import { LuFileDown, LuFileInput, LuFileOutput } from "react-icons/lu";
import { RiEditLine } from "react-icons/ri";
import TableLayout from "../../../layout/TableLayout";
import axiosInstance from "../../../utils/axiosInstance";
import formatDate from "../../../utils/formateDate";
import BranchSelector from "../../ui/BranchSelector";
import Button from "../../ui/Button";
import ExcelUpload from "../../minorComponent/ExcelUpload";
import {
  AddHotel,
  EditHotel,
  UpdateHotelPrice,
} from "./AdminSettingSubComponents/HotelComponents";
import usePagination from "../../../hooks/usePagination";
import { TablePagination } from "../../majorComponent/Pagination";
import { toast } from "react-toastify";
import AdminSettingHeader from "../AdminSettingHeader";
import ImportExport from "../../header/ImportExport";

const Hotel = () => {
  const [importFile, setImportFile] = useState();
  const [addHotel, setAddHotel] = useState(false);
  const [editHotel, setEditHotel] = useState(false);
  const [updateHotel, setUpdateHotel] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState({});

  const [hotelDetails, setHotelDetails] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [filteredBraches, setFilteredBraches] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchHotelDetails = async () => {
    try {
      const { data } = await axiosInstance.get("admin-settings/hotel/get");
      if (!data.success) {
        toast.error("Failed to get hotels");
        return;
      }
      if (data?.hotels?.length > 0) {
        setHotelDetails(data.hotels);
        setSelectedBranch(
          selectedBranch ? selectedBranch : data.hotels[0]?.branch
        );
      }
    } catch (error) {
      console.error("Error fetching users:", error);
      toast.error("Failed to get hotels");
    }
  };

  useEffect(() => {
    fetchHotelDetails();
  }, []);

  useEffect(() => {
    const filterByBranch = () => {
      let filtered = hotelDetails;

      if (selectedBranch?._id) {
        filtered = filtered.filter(
          ({ branch }) =>
            branch?._id?.toString() === selectedBranch._id?.toString()
        );
      }

      if (searchQuery.trim()) {
        const lower = searchQuery.toLowerCase();
        filtered = filtered.filter((item) =>
          item.name?.toLowerCase().includes(lower)
        );
      }

      setFilteredBraches(filtered);
    };

    filterByBranch();
  }, [selectedBranch, hotelDetails, searchQuery]);

  const tbColumns = [
    { key: "Icon", label: "" },
    { key: "name", label: "Name" },
    { key: "category", label: "Category " },
    { key: "email", label: "Email" },
    { key: "Price", label: "Price" },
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
        <AdminSettingHeader
          title="Hotel"
          searchQuery={searchQuery}
          onSearchChange={(e) => setSearchQuery(e.target.value)}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
          onAddClick={() => setAddHotel(true)}
        />
        <ImportExport
          onImportClick={() => setImportFile(true)}
          downloadName={"Hotel_Formate.xlsx"}
          downloadSrc={"../../../assets/FormateFile/multiple_hotels_data.xlsx"}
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
                    {/* Conditional rendering */}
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
                    ) : col.key === "category" ? (
                      <span className="flex flex-row gap-[3px] ">
                        {Array.from({ length: row[col.key] }, (_, i) => (
                          <FaStar key={i} className="text-[#B6CE00]" />
                        ))}
                      </span>
                    ) : col.key === "Price" ? (
                      <span
                        className="text-primary underline font-medium font-outfit text-[17px] cursor-pointer"
                        onClick={() => {
                          setSelectedHotel(row);
                          setUpdateHotel(true);
                        }}
                      >
                        Update
                      </span>
                    ) : col.key === "Date" ? (
                      <span className="">{formatDate(row.createdAt)}</span>
                    ) : col.key === "Edit" ? (
                      <Button
                        onClick={() => {
                          setSelectedHotel(row);
                          setEditHotel(true);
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
          uploadPath={"/admin-settings/hotel/create/excel/"}
          refetchDetails={fetchHotelDetails}
          onChange={() => setImportFile(false)}
          branch={selectedBranch._id}
        />
      )}
      {addHotel && (
        <AddHotel
          fetchHotelDetails={fetchHotelDetails}
          onChange={() => setAddHotel(false)}
          branch={selectedBranch._id}
        />
      )}
      {editHotel && (
        <EditHotel
          fetchHotelDetails={fetchHotelDetails}
          onChange={() => setEditHotel(false)}
          branch={selectedBranch._id}
          data={selectedHotel}
        />
      )}
      {updateHotel && (
        <UpdateHotelPrice
          fetchHotelDetails={fetchHotelDetails}
          onChange={() => setUpdateHotel(false)}
          branch={selectedBranch._id}
          data={selectedHotel}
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

export default Hotel;
