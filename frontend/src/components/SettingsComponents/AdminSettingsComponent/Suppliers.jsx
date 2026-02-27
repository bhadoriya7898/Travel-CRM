import { useEffect, useState } from "react";
import Button from "../../ui/Button";
import { CiSearch } from "react-icons/ci";
import TableLayout from "../../../layout/TableLayout";
import { RiEditLine } from "react-icons/ri";
import {
  AddSupplier,
  EditSupplier,
} from "./AdminSettingSubComponents/SupplierComponents";
import axiosInstance from "../../../utils/axiosInstance";
import formatDate from "../../../utils/formateDate";
import BranchSelector from "../../ui/BranchSelector";
import { LuFileDown, LuFileInput, LuFileOutput } from "react-icons/lu";
import ExcelUpload from "../../minorComponent/ExcelUpload";
import { TablePagination } from "../../majorComponent/Pagination";
import usePagination from "../../../hooks/usePagination";
import AdminSettingHeader from "../AdminSettingHeader";
import ImportExport from "../../header/ImportExport";

const Suppliers = () => {
  const [addSupplier, setAddSupplier] = useState(false);
  const [editSupplier, setEditSupplier] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState({});
  const [supplierDetails, setSupplierDetails] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [filteredBraches, setFilteredBraches] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const [importFile, setImportFile] = useState(false);

  const fetchSupplierDetails = async () => {
    try {
      const res = await axiosInstance.get("admin-settings/supplier/get");
      setSupplierDetails(res.data.suppliers);
      setSelectedBranch(
        selectedBranch ? selectedBranch : res?.data?.suppliers[0]?.branch
      );
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchSupplierDetails();
  }, []);

  const filterByBranch = () => {
    let filtered = supplierDetails;

    if (selectedBranch?._id) {
      filtered = filtered.filter(
        ({ branch }) =>
          branch?._id?.toString() === selectedBranch._id?.toString()
      );
    }

    if (searchQuery.trim()) {
      const lower = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.companyName?.toLowerCase().includes(lower) ||
          `${item.firstName} ${item.lastName}`.toLowerCase().includes(lower)
      );
    }

    setFilteredBraches(filtered);
  };

  useEffect(() => {
    filterByBranch();
  }, [selectedBranch, supplierDetails, searchQuery]);

  const tbColumns = [
    { key: "companyName", label: "Company" },
    { key: "supplierName", label: "Supplier Name" },
    { key: "email", label: "Email" },
    { key: "mobile", label: "Mobile" },
    { key: "address", label: "Location" },
    { key: "addBy", label: "By" },
    { key: "createdAt", label: "Date" },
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
          title="Supplier"
          searchQuery={searchQuery}
          onSearchChange={(e) => setSearchQuery(e.target.value)}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
          onAddClick={() => setAddSupplier(true)}
        />
        <ImportExport
          onImportClick={() => setImportFile(true)}
          downloadName={"Supplier_Formate.xlsx"}
          downloadSrc={"../../../assets/FormateFile/supplier_schema.xlsx"}
        />
        <div>
          <TableLayout columns={tbColumns}>
            {currentData?.map((row) => (
              <tr key={row.id} className="h-[30px] rounded-lg">
                {tbColumns.map((col) => (
                  <td
                    key={col.key}
                    className="text-sm text-text-primary align-top"
                  >
                    {/* Conditional rendering */}
                    {col.key === "supplierName" ? (
                      <span className="">
                        {`${row.firstName} ${row.lastName} `}
                      </span>
                    ) : col.key === "createdAt" ? (
                      <span className="">{formatDate(row.createdAt)}</span>
                    ) : col.key === "Edit" ? (
                      <Button
                        className="bg-white"
                        onClick={() => {
                          setSelectedSupplier(row);
                          setEditSupplier(true);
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

      <TablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        totalRecords={filteredBraches?.length}
      />
      {importFile && (
        <ExcelUpload
          uploadPath={"/admin-settings/supplier/create/excel/"}
          refetchDetails={fetchSupplierDetails}
          onChange={() => setImportFile(false)}
          branch={selectedBranch._id}
        />
      )}

      {addSupplier && (
        <AddSupplier
          fetchSupplierDetails={fetchSupplierDetails}
          onChange={() => setAddSupplier(false)}
          branch={selectedBranch._id}
        />
      )}
      {editSupplier && (
        <EditSupplier
          fetchSupplierDetails={fetchSupplierDetails}
          onChange={() => setEditSupplier(false)}
          branch={selectedBranch._id}
          data={selectedSupplier}
        />
      )}
    </>
  );
};

export default Suppliers;
