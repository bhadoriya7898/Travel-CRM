import React, { useEffect, useState } from "react";
import Button from "../components/ui/Button";
import BranchSelector from "../components/ui/BranchSelector";
import axiosInstance from "../utils/axiosInstance";
import TableLayout from "../layout/TableLayout";
import { AddExpensesCard } from "../components/subComponents/ExpensesComponents";
import { FiSearch } from "react-icons/fi";
import InputBox from "../components/ui/InputBox";
import SelectorBox from "../components/ui/SelectorBox";
import { useForm } from "react-hook-form";
import usePagination from "../hooks/usePagination";
import { TablePagination } from "../components/majorComponent/Pagination";
import Selector from "../components/ui/Selector";
import formatDate from "../utils/formateDate";

const Expenses = () => {
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { isSubmitting },
  } = useForm();

  const [expensesDetails, setExpensesDetails] = useState();
  const [selectedBranch, setSelectedBranch] = useState();
  const [filteredBraches, setFilteredBraches] = useState();

  const [status, setStatus] = useState();
  const [openStatus, setOpenStatus] = useState(false);

  const [paymentType, setPaymentType] = useState();
  const [openPaymentType, setOpenPaymentType] = useState(false);

  const [amountStates, setAmountStates] = useState({
    totel: 0,
    paid: 0,
    pending: 0,
  });

  const [addExpenses, setAddExpenses] = useState(false);

  const fetchExpensesDetails = async () => {
    try {
      const res = await axiosInstance.get("expenses/get");
      console.log(res.data.expenses);
      setExpensesDetails(res.data.expenses);
    } catch (error) {}
  };

  const filterByBranch = () => {
    const filterBraches = expensesDetails?.filter(
      ({ branch }) => branch?._id.toString() === selectedBranch?._id.toString()
    );
    setFilteredBraches(filterBraches);

    const { totalAmount, pendingAmount, paidAmount } = filterBraches?.reduce(
      (acc, item) => {
        const amount = item.amount || 0;
        acc.totalAmount += amount;

        if (item.status === "Pending") {
          acc.pendingAmount += amount;
        } else if (item.status === "Paid") {
          acc.paidAmount += amount;
        }

        return acc;
      },
      {
        totalAmount: 0,
        pendingAmount: 0,
        paidAmount: 0,
      }
    ) || { totalAmount: 0, pendingAmount: 0, paidAmount: 0 };

    setAmountStates({
      totel: totalAmount,
      paid: paidAmount,
      pending: pendingAmount,
    });
  };

  const handleFilterByQuery = (data) => {
    console.log("Filter Data:", data);

    let filtered = expensesDetails || [];

    // ✅ Branch filter
    if (selectedBranch) {
      filtered = filtered.filter(
        ({ branch }) =>
          branch?._id.toString() === selectedBranch?._id.toString()
      );
    }

    // ✅ Date filter
    if (data.fromDate) {
      filtered = filtered.filter(
        (item) => new Date(item.date) >= new Date(data.fromDate)
      );
    }
    if (data.toDate) {
      filtered = filtered.filter(
        (item) => new Date(item.date) <= new Date(data.toDate)
      );
    }

    // ✅ Keyword filter (searching in remark or any other field you want)
    if (data.Keyword) {
      const keyword = data.Keyword.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.remark?.toLowerCase().includes(keyword) ||
          item.paymentType?.toLowerCase().includes(keyword)
      );
    }

    // ✅ Payment type filter
    if (data.paymentType) {
      filtered = filtered.filter(
        (item) => item.paymentType === data.paymentType
      );
    }

    // ✅ Status filter
    if (data.status) {
      filtered = filtered.filter((item) => item.status === data.status);
    }

    // ✅ Set final filtered data
    setFilteredBraches(filtered);

    // ✅ Recalculate totals
    const { totalAmount, pendingAmount, paidAmount } = filtered.reduce(
      (acc, item) => {
        const amount = item.amount || 0;
        acc.totalAmount += amount;

        if (item.status === "Pending") {
          acc.pendingAmount += amount;
        } else if (item.status === "Paid") {
          acc.paidAmount += amount;
        }
        return acc;
      },
      { totalAmount: 0, pendingAmount: 0, paidAmount: 0 }
    );

    setAmountStates({
      totel: totalAmount,
      paid: paidAmount,
      pending: pendingAmount,
    });
  };

  useEffect(() => {
    fetchExpensesDetails();
  }, []);

  useEffect(() => {
    filterByBranch();
  }, [selectedBranch, expensesDetails]);

  const handleStatusChange = (value) => {
    setStatus(value);
    setValue("status", value);
  };

  const handlePaymentTypeChange = (value) => {
    setPaymentType(value);
    setValue("paymentType", value);
  };

  const tbColumns = [
    { key: "count", label: "ID" },
    { key: "paymentType", label: "Type" },
    { key: "amount", label: "Amount" },
    { key: "remark", label: "Remark" },
    { key: "date", label: "Date" },
    { key: "status", label: "Status" },
  ];

  const { currentPage, totalPages, currentData, goToPage } = usePagination(
    filteredBraches,
    10
  );
  return (
    <>
      <div className="flex w-full flex-col gap-[35px] rounded-[20px] border-1 border-border-color p-[10px] bg-white min-w-0">
        <div className="flex flex-row justify-between w-full flex-wrap gap-[20px] min-w-0">
          <h1 className="text-text-primary font-medium font-outfit text-[32px]">
            Expenses
          </h1>

          <span className="flex flex-row gap-[20px] min-w-0">
            <BranchSelector
              className="!w-[200px]"
              setSelectedBranch={setSelectedBranch}
              selectedBranch={selectedBranch}
              filterByBranch={filterByBranch}
            />
            <Button
              className="bg-primary text-white"
              onClick={() => setAddExpenses(true)}
            >
              Add Expenses
            </Button>
          </span>
        </div>

        <form
          onSubmit={handleSubmit(handleFilterByQuery)}
          className="flex flex-row flex-wrap gap-[10px] min-w-0"
        >
          <InputBox
            id="toDate"
            type="date"
            label={"To Date"}
            placeholder="DD-MM-YYYY"
            register={register}
            className="!w-[200px]"
          />
          <InputBox
            id="fromDate"
            type="date"
            label={"From Date"}
            placeholder="DD-MM-YYYY"
            register={register}
            className="!w-[200px]"
          />
          <InputBox
            id="Keyword"
            type="text"
            label={"Keyword"}
            placeholder="Keyword"
            register={register}
            className="!w-[200px]"
          />

          <Selector
            control={control}
            id="paymentType"
            label="Payment Type*"
            register={register}
            options={[
              { label: "Paytm", value: "Paytm" },
              { label: "Gpay", value: "Gpay" },
              { label: "Paypal", value: "Paypal" },
            ]}
            className={" !w-full"}
            required
          />

          <Selector
            control={control}
            id="status"
            label="Status*"
            options={[
              { label: "Paid", value: "Paid" },
              { label: "Pending", value: "Pending" },
            ]}
            register={register}
            className={" !w-full"}
            required
          />

          <Button loading={isSubmitting} type="submit">
            <FiSearch />{" "}
          </Button>
        </form>

        <div className="flex flex-row flex-wrap gap-[11px] w-full justify-between min-w-0">
          <span className="w-full sm:w-[310px] h-[67px] rounded-[14px] text-center border-1 border-border-color">
            <h1 className="font-outfit font-bold text-[22px] text-text-primary">
              {" "}
              &#x20b9; {amountStates.totel}
            </h1>
            <h3 className="font-outfit font-medium text-[14px] text-text-secondary">
              Total Amount
            </h3>
          </span>

          <span className="w-full sm:w-[310px] h-[67px] rounded-[14px] text-center border-1 border-border-color">
            <h1 className="font-outfit font-bold text-[22px] text-text-primary">
              &#x20b9; {amountStates.paid}
            </h1>
            <h3 className="font-outfit font-medium text-[14px] text-text-secondary">
              Paid
            </h3>
          </span>

          <span className="w-full sm:w-[310px] h-[67px] rounded-[14px] text-center border-1 border-border-color">
            <h1 className="font-outfit font-bold text-[22px] text-text-primary">
              &#x20b9; {amountStates.pending}
            </h1>
            <h3 className="font-outfit font-medium text-[14px] text-text-secondary">
              Pending
            </h3>
          </span>
        </div>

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
                    ) : col.key === "date" ? (
                      <span className="">{formatDate(row.createdAt)}</span>
                    ) : (
                      row[col.key]
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </TableLayout>
        </div>

        {addExpenses && (
          <AddExpensesCard
            onChange={() => setAddExpenses(false)}
            branch={selectedBranch}
            reFetchData={fetchExpensesDetails}
          />
        )}
      </div>
      <TablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        totalRecords={filteredBraches?.length}
      />
    </>
  );
};

export default Expenses;
