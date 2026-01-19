const QueriesStatsRow = ({ stats, status, setStatus }) => {
  const handleStatusClick = (statusKey) => {
    if (statusKey) setStatus(statusKey);
  };

  return (
    <div className="flex flex-wrap gap-[25px]">
      {stats.map((data) => {
        const isActive = status === data.key;

        return (
          <span
            onClick={() => handleStatusClick(data.key)}
            key={data.key}
            className={[
              "query-stat-card",
              "h-[70px] min-w-[150px] rounded-[14px]",
              "flex flex-col flex-wrap gap-[7px] justify-center items-center",
              "px-[7px] py-[2px]",
              data.style,
              "cursor-pointer transition-opacity ease-out",
              isActive ? "opacity-95 query-stat-card--active" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <h1 className="text-white text-[21px] font-outfit font-bold">
              {data.count}
            </h1>
            <h3 className="font-outfit font-medium text-white text-[15px] capitalize">
              {data.label}
            </h3>
          </span>
        );
      })}
    </div>
  );
};

export default QueriesStatsRow;
