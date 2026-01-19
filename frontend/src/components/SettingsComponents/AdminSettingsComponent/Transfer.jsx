import { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";
import { LuFileDown, LuFileInput, LuFileOutput } from "react-icons/lu";
import { RiEditLine } from "react-icons/ri";
import TableLayout from "../../../layout/TableLayout";
import Button from "../../ui/Button";
import ExcelUpload from "../../minorComponent/ExcelUpload";
import {
  AddTransfer,
  EditTransfer,
  UpdateTransferPrice,
} from "./AdminSettingSubComponents/TransferComponent";

import { logo } from "../../../assets/images";
import usePagination from "../../../hooks/usePagination";
import axiosInstance from "../../../utils/axiosInstance";
import formatDate from "../../../utils/formateDate";
import { TablePagination } from "../../majorComponent/Pagination";
import BranchSelector from "../../ui/BranchSelector";
import AdminSettingHeader from "../AdminSettingHeader";
import ImportExport from "../../header/ImportExport";

const Transfer = () => {
  const [addTransfer, setAddTransfer] = useState(false);
  const [importFile, setImportFile] = useState(false);
  const [editTransfer, setEditTransfer] = useState(false);
  const [selectedTransfer, setSelectedTransfer] = useState({});
  const [transferDetails, setTransferDetails] = useState([]);
  const [updateTransferPrice, setUpdateTransferPrice] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [filteredBraches, setFilteredBraches] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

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

  const fetchTransferDetails = async () => {
    try {
      const res = await axiosInstance.get("admin-settings/transfer/get");
      setTransferDetails(res.data.transfers);
      setSelectedBranch(
        selectedBranch ? selectedBranch : res?.data?.transfers[0]?.branch
      );
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchTransferDetails();
  }, []);

  useEffect(() => {
    const filterByBranch = () => {
      let filtered = transferDetails;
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
  }, [selectedBranch, transferDetails, searchQuery]);

  const { currentPage, totalPages, goToPage } = usePagination(
    filteredBraches,
    10
  );

  return (
    <>
      <div className="flex w-full flex-col  gap-[35px] rounded-[20px] border-1 border-border-color p-[10px] bg-white">
        <AdminSettingHeader
          title="Transfer"
          searchQuery={searchQuery}
          onSearchChange={(e) => setSearchQuery(e.target.value)}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
          onAddClick={() => setAddTransfer(true)}
        />
        <ImportExport
          onImportClick={() => setImportFile(true)}
          downloadName={"Transfer_Formate.xlsx"}
          downloadSrc={"../../../assets/FormateFile/transfer_schema.xlsx"}
        />

        <div>
          <TableLayout columns={tbColumns} className="w-full">
            {filteredBraches?.map((row) => (
              <tr key={row.id} className="h-[30px]  rounded-lg">
                {tbColumns.map((col) => (
                  <td key={col.key} className="text-sm text-text-primary">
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
                    ) : col.key === "Price" ? (
                      <span
                        className="text-primary underline font-medium font-outfit text-[17px] cursor-pointer"
                        onClick={() => {
                          setSelectedTransfer(row);
                          setUpdateTransferPrice(true);
                        }}
                      >
                        Update
                      </span>
                    ) : col.key === "Date" ? (
                      <span className="">{formatDate(row.createdAt)}</span>
                    ) : col.key === "Edit" ? (
                      <Button
                        className="bg-white"
                        onClick={() => {
                          setSelectedTransfer(row);
                          setEditTransfer(true);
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
      </div>

      {importFile && (
        <ExcelUpload
          uploadPath={"/admin-settings/transfer/create/excel/"}
          refetchDetails={fetchTransferDetails}
          onChange={() => setImportFile(false)}
          branch={selectedBranch._id}
        />
      )}
      {addTransfer && (
        <AddTransfer
          onChange={() => setAddTransfer(false)}
          branch={selectedBranch?._id}
          reFetchDetails={fetchTransferDetails}
        />
      )}
      {editTransfer && (
        <EditTransfer
          onChange={() => setEditTransfer(false)}
          defaultData={selectedTransfer}
          branch={selectedBranch?._id}
          reFetchDetails={fetchTransferDetails}
        />
      )}
      {updateTransferPrice && (
        <UpdateTransferPrice
          reFetchDetails={fetchTransferDetails}
          onChange={() => setUpdateTransferPrice(false)}
          branch={selectedBranch._id}
          defaultData={selectedTransfer}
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

export default Transfer;
