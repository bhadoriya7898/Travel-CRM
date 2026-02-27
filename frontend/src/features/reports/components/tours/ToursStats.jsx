// src/pages/Reports/components/ToursStats.jsx

const StatCard = ({ count, label, bgColor }) => (
  <div
    className={`rounded-xl flex flex-col justify-center items-center px-4 py-4 min-h-[80px] ${bgColor}`}
  >
    <h1 className="text-text-primary text-lg sm:text-xl font-outfit font-bold">
      {count}
    </h1>
    <h3 className="font-outfit font-medium text-text-secondary text-sm capitalize text-center">
      {label}
    </h3>
  </div>
);

const ToursStats = ({ stats }) => (
  <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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