import { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";
import { RiEditLine } from "react-icons/ri";
import usePagination from "../../../hooks/usePagination";
import TableLayout from "../../../layout/TableLayout";
import axiosInstance from "../../../utils/axiosInstance";
import formatDate from "../../../utils/formateDate";
import { TablePagination } from "../../majorComponent/Pagination";
import BranchSelector from "../../ui/BranchSelector";
import Button from "../../ui/Button";
import {
  AddCurrency,
  EditCurrency,
} from "./AdminSettingSubComponents/CurrencyComponent";
import AdminSettingHeader from "../AdminSettingHeader";

const Currency = () => {
  const [currencyDetails, setCurrencyDetails] = useState([]);
  const [addCurrency, setAddCurrency] = useState(false);
  const [editCurrency, setEditCurrency] = useState({ data: null, open: false });
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [filteredBraches, setFilteredBraches] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchCurrencyDetails = async () => {
    try {
      const res = await axiosInstance.get("admin-settings/currency/get");
      console.log(res.data);
      setCurrencyDetails(res.data.currencies);
      setSelectedBranch(
        selectedBranch ? selectedBranch : res?.data?.currencies[0]?.branch
      );
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchCurrencyDetails();
  }, []);

  const filterByBranch = () => {
    let filtered = currencyDetails;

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
  }, [selectedBranch, currencyDetails, searchQuery]);

  const tbColumns = [
    { key: "name", label: "Name" },
    // { key: "Currency", label: "Currency Rate (To INR)" },
    { key: "status", label: "Status " },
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
          title="Currency"
          searchQuery={searchQuery}
          onSearchChange={(e) => setSearchQuery(e.target.value)}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
          onAddClick={() => setAddCurrency(true)}
        />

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
                  ) : col.key === "Date" ? (
                    <span className="">{formatDate(row.createdAt)}</span>
                  ) : col.key === "Edit" ? (
                    <Button
                      onClick={() => setEditCurrency({ open: true, data: row })}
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
      <TablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        totalRecords={filteredBraches?.length}
      />

      {addCurrency && (
        <AddCurrency
          onChange={() => setAddCurrency(false)}
          branch={selectedBranch._id}
          reFetchDetails={fetchCurrencyDetails}
        />
      )}
      {editCurrency.open && (
        <EditCurrency
          onChange={() => setEditCurrency({ open: false, data: null })}
          branch={selectedBranch._id}
          data={editCurrency.data}
          reFetchDetails={fetchCurrencyDetails}
        />
      )}
    </>
  );
};

export default Currency;
