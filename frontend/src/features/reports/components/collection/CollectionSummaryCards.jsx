const CollectionSummaryCards = ({ summaryColumns }) => (
  <div className="flex justify-between flex-row flex-wrap gap-[25px] w-full">
    {summaryColumns?.map((data) => (
      <span
        key={data?.label}
        className={`h-[67px] min-w-[86px] w-[200px] max-w-[200px] rounded-[14px] flex flex-col flex-wrap gap-[7px] justify-center items-center px-[7px] py-[2px] ${data?.style}`}
      >
        <h1 className="text-text-primary text-[21px] font-outfit font-bold">
          {data?.count}
        </h1>
        <h3 className="font-outfit font-medium text-text-secondary text-[15px] capitalize">
          {data?.label}
        </h3>
      </span>
    ))}
  </div>
);

export default CollectionSummaryCards;
