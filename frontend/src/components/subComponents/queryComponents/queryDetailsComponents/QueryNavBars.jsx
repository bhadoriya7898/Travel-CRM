import { querySubNav } from "../../../../utils/Query.utils";

const QueryNavBars = ({ setActiveTab, activeTab, isMediumDevice }) => {
  if (isMediumDevice) {
    return (
      <NavBarMediumDevice activeTab={activeTab} setActiveTab={setActiveTab} />
    );
  }
  return <NavBarDesktop activeTab={activeTab} setActiveTab={setActiveTab} />;
};

export default QueryNavBars;

const NavBarDesktop = ({ setActiveTab, activeTab }) => {
  return (
    <div className="flex flex-col  w-[253px] border-1 border-border-color rounded-[20px] p-[20px] gap-[10px]">
      {querySubNav.map((item) => (
        <div
          key={item.key}
          onClick={() => setActiveTab(item.key)}
          className={`${
            activeTab == item.key
              ? "text-primary text-[16px] font-outfit font-medium bg-secondery"
              : "text-text-secondary"
          }  flex flex-row gap-[10px] p-[10px] rounded-[10px] cursor-pointer items-center`}
        >
          <item.icon />
          {item.label}
        </div>
      ))}{" "}
    </div>
  );
};

const NavBarMediumDevice = ({ setActiveTab, activeTab }) => {
  return (
    <div className="flex flex-nowrap gap-4 overflow-x-auto min-w-full py-2">
      {querySubNav.map((item) => (
        <div
          key={item.key}
          onClick={() => setActiveTab(item.key)}
          className={`${
            activeTab === item.key
              ? "text-primary text-[16px] font-outfit font-medium bg-secondery"
              : "text-text-secondary"
          } whitespace-nowrap border border-border-color p-[10px] rounded-[10px] cursor-pointer flex items-center flex-shrink-0 hover:text-primary hover:text-[16px]  hover:bg-secondery`}
        >
          {item.label}
        </div>
      ))}
    </div>
  );
};
