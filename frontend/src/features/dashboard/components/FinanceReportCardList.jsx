const financeReport = [
  {
    key: "sales",
    title: "This Month Sales",
    color: "bg-[#67B7DC]/30",
    prefix: "₹",
  },
  {
    key: "collection",
    title: "ThisMonthCollections",
    color: "bg-[#DC67CE]/30",
    prefix: "₹",
  },
  {
    key: "totalPendingCollection",
    title: "TotalPendingCollection",
    color: "bg-[#DC6788]/30",
    prefix: "₹",
  },
  {
    key: "totalSupplierPending",
    title: "TotalSupplierPending",
    color: "bg-[#DC8C67]/30",
    prefix: "₹",
  },
  {
    key: "expenses",
    title: "ThisMonthExpense",
    color: "bg-[#DED571]/30",
    prefix: "-₹",
  },
];

const FinanceReportCardList = ({ finances }) => (
  <div className="flex flex-col gap-[42px]">
    <div>
      <h1 className="font-outfit font-medium text-[32px] text-text-primary ">
        Finance Report
      </h1>
    </div>

    <div className="flex flex-col gap-[18px] w-full flex-wrap">
      {financeReport?.map(({ key, title, color, prefix }) => (
        <div
          key={key}
          className={`flex flex-row ${color} w-full items-center flex-wrap   p-[10px] gap-[10px] justify-between rounded-[10px] `}
        >
          <h1 className="font-outfit font-semibold text-[24px] text-text-primary">
            {title}
          </h1>
          <h3 className="font-outfit font-medium text-[20px] text-text-primary">
            {prefix} {Number(finances?.[key] || 0).toLocaleString("en-IN")}
          </h3>
        </div>
      ))}
    </div>
  </div>
);

export default FinanceReportCardList;
