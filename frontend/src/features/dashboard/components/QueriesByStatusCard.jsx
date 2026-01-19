const queryStatuses = [
  { key: "new", label: "New", color: "#50C8E9" },
  { key: "active", label: "Active", color: "#5E67EB" },
  { key: "no_connect", label: "Not Connect", color: "#A08AED" },
  { key: "hot_lead", label: "Hot Lead", color: "#E686EA" },
  { key: "confirmed", label: "Confirmed", color: "#F36B6B" },
  { key: "cancelled", label: "Cancelled", color: "#F6A773" },
  { key: "invalid", label: "Invalid", color: "#F9EC8B" },
  { key: "follow_up", label: "Follow up", color: "#54DC7F" },
];

const QueriesByStatusCard = ({ queriesByStatus }) => {
  const hasData = queriesByStatus && Object.keys(queriesByStatus).length > 0;

  return (
    <div className="flex flex-1 max-w-full sm:max-w-auto sm:min-w-[380px] min-h-[496px] flex-col gap-[15px] p-[10px] border-1 border-border-color rounded-[20px]  bg-white">
      <h1 className="font-outfit text-[32px] font-medium text-text-primary">
        Queries By Status
      </h1>

      {hasData ? (
        <div className="flex flex-row items-start">
          <div className="flex flex-col gap-4 flex-1">
            {queryStatuses?.map(({ key, label }) => (
              <div
                key={key}
                className="flex items-center text-[18px] font-medium text-[#636262] gap-2"
              >
                {label}: {Number(queriesByStatus?.[key] || 0).toFixed(1)}%
              </div>
            ))}
          </div>

          <div className="relative flex flex-col  ml-6 min-h-[210px] w-[50%]">
            {queryStatuses?.map(({ key, color }, idx) => (
              <div
                key={key}
                style={{
                  marginBottom: idx !== queryStatuses.length - 1 ? "30px" : "0",
                }}
                className="relative z-10 mb-2 w-[100%] rounded-r-[10px] rounded-l-[10px] bg-border-color h-[14px] border-[2px] border-white"
              >
                <div
                  className="rounded-l-[10px]"
                  style={{
                    backgroundColor: color,
                    width: `${queriesByStatus?.[key] || 0}%`,
                    height: "100%",
                  }}
                ></div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex  items-center justify-center pt-[80px] text-text-secondary font-medium">
          No records found.
        </div>
      )}
    </div>
  );
};

export default QueriesByStatusCard;
