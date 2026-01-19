const FinanceYearSummaryRow = ({ finances }) => {
  const year = new Date().getFullYear().toString();
  const yearSales = Number(finances?.yearSales || 0);
  const yearCollection = Number(finances?.yearCollection || 0);

  return (
    <div className="flex flex-col  md:flex-row justify-between gap-[20px] w-full">
      <div className="bg-white flex flex-col items-center justify-center w-full md:[width:calc(50%-15px)] min-h-[100px] p-[12px] border-border-color border-1 rounded-[20px] gap-[10px]">
        <h1 className="font-bold font-outfit text-[32px] text-text-primary">
          ₹
          {yearSales.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </h1>
        <h3 className="font-medium font-outfit text-[20px] text-text-secondary">
          {year} Sales
        </h3>
      </div>

      <div className="bg-white flex flex-col items-center justify-center w-full md:[width:calc(50%-15px)] min-h-[100px] p-[12px] border-border-color border-1 rounded-[20px] gap-[10px]">
        <h1 className="font-bold font-outfit text-[32px] text-text-primary">
          ₹
          {yearCollection.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </h1>
        <h3 className="font-medium font-outfit text-[20px] text-text-secondary">
          {year} Collections
        </h3>
      </div>
    </div>
  );
};

export default FinanceYearSummaryRow;
