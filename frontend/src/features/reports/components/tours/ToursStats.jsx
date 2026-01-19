const StatCard = ({ count, label, bgColor }) => (
  <span
    className={`h-[67px] min-w-[86px] w-[200px] max-w-[200px] rounded-[14px] flex flex-col flex-wrap gap-[7px] justify-center items-center px-[7px] py-[2px] ${bgColor}`}
  >
    <h1 className="text-text-primary text-[21px] font-outfit font-bold">
      {count}
    </h1>
    <h3 className="font-outfit font-medium text-text-secondary text-[15px] capitalize">
      {label}
    </h3>
  </span>
);

const ToursStats = ({ stats }) => (
  <div className="flex justify-between flex-row flex-wrap gap-[25px] w-full">
    <StatCard count={stats.total} label="Total" bgColor="bg-[#655BE6]/20" />
    <StatCard
      count={stats.completed}
      label="Completed"
      bgColor="bg-[#0CB5B5]/20"
    />
    <StatCard
      count={stats.upcoming}
      label="Upcoming"
      bgColor="bg-[#FF6600]/20"
    />
  </div>
);

export default ToursStats;
