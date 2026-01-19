import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import Button from "../ui/Button";
import Input from "../ui/Input";
import { AddExpensesCard } from "./subComponents/ExpensesComponents";

const ExpensesCard = () => {
  const payments = [
    {
      id: "#2356",
      type: "Paypal",
      amount: "₹0",
      branch: "Metafly",
      remark: "Remark...",
      date: "23-10-2025",
      status: "Pending",
    },
    {
      id: "#2356",
      type: "Paypal",
      amount: "₹0",
      branch: "Metafly",
      remark: "Remark...",
      date: "23-10-2025",
      status: "Paid",
    },
    {
      id: "#2356",
      type: "Paypal",
      amount: "₹0",
      branch: "Metafly",
      remark: "Remark...",
      date: "23-10-2025",
      status: "Paid",
    },
    {
      id: "#2356",
      type: "Paypal",
      amount: "₹0",
      branch: "Metafly",
      remark: "Remark...",
      date: "23-10-2025",
      status: "Pending",
    },
  ];

  const [addExpenses, setAddExpenses] = useState(false);

  return (
    <>
      <div className="flex items-center justify-center flex-col gap-[25px] p-[20px] w-full  border-1 border-border-color rounded-[20px] bg-white">
        <div className="flex flex-row items-center justify-between w-full rounded-[20px]">
          <h1 className="font-outfit font-medium text-[32px] text-text-primary">
            Expenses
          </h1>
          <Button
            className="bg-primary text-white"
            onClick={() => setAddExpenses(true)}
          >
            Add Expenses
          </Button>
        </div>

        <div className="flex flex-col gap-[25px] w-full">
          <div className="flex flex-wrap items-center justify-start gap-[10px] w-full">
            <Input
              id="startdate"
              type="date"
              placeholder="DD-MM-YYYY"
              className="uppercase "
            />

            <Input
              id="enddate"
              type="date"
              placeholder="DD-MM-YYYY"
              className="uppercase   "
            />

            <Input
              id="keyword"
              type="text"
              placeholder="Keyword"
              className=" "
            />

            <Button className="border-1 border-border-color">
              <CiSearch />
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-start gap-[11px]">
            <div className="w-[310px] h-[67px] rounded-[14px] border-border-color border-1 flex items-center justify-center flex-col">
              <h1>Rs 0 </h1>
              <h3>Total Amount</h3>
            </div>
            <div className="w-[310px] h-[67px] rounded-[14px] border-border-color border-1 flex items-center justify-center flex-col">
              <h1>Rs 0 </h1>
              <h3>Total Amount</h3>
            </div>
            <div className="w-[310px] h-[67px] rounded-[14px] border-border-color border-1 flex items-center justify-center flex-col">
              <h1>Rs 0 </h1>
              <h3>Total Amount</h3>
            </div>
          </div>
        </div>

        <div className="p-4 w-full bg-primary/4 rounded-[20px] border-1 border-border-color ">
          <div className="overflow-x-auto   ">
            <table className="min-w-full  text-sm ">
              {/* Table Head */}
              <thead>
                <tr className=" text-left text-text-secondary">
                  <th className="px-4 py-3 font-semibold">Id</th>
                  <th className="px-4 py-3 font-semibold">Type</th>
                  <th className="px-4 py-3 font-semibold">Amount</th>
                  <th className="px-4 py-3 font-semibold">Branch</th>
                  <th className="px-4 py-3 font-semibold">Remark</th>
                  <th className="px-4 py-3 font-semibold">Payment Date</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              {/* Table Body */}
              <tbody>
                {payments.map((row, index) => (
                  <tr key={index} className=" hover:bg-primary transition">
                    <td className="px-4 py-3">{row.id}</td>
                    <td className="px-4 py-3">{row.type}</td>
                    <td className="px-4 py-3">{row.amount}</td>
                    <td className="px-4 py-3">{row.branch}</td>
                    <td className="px-4 py-3">{row.remark}</td>
                    <td className="px-4 py-3">{row.date}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-lg text-white text-xs font-medium ${
                          row.status === "Paid" ? "bg-primary" : "bg-primary/60"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {addExpenses && (
        <AddExpensesCard onChange={() => setAddExpenses(!addExpenses)} />
      )}
    </>
  );
};

export default ExpensesCard;
