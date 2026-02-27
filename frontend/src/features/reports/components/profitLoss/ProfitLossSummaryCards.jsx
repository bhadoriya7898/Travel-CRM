// src/pages/Reports/components/ProfitLossSummaryCards.jsx

const ProfitLossSummaryCards = ({ dataColumns }) => (
  <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
    {dataColumns?.map((data) => (
      <div
        key={data?.label}
        className={`rounded-xl flex flex-col justify-center items-center px-4 py-4 min-h-[80px] ${data?.style}`}
      >
        <h1 className="text-text-primary text-lg sm:text-xl font-outfit font-bold">
          {data?.count}
        </h1>
        <h3 className="font-outfit font-medium text-text-secondary text-sm capitalize text-center">
          {data?.label}
        </h3>
      </div>
    ))}
  </div>
);

export default ProfitLossSummaryCards;