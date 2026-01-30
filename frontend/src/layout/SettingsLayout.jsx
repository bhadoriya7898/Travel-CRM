import { NavLink, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { settingsMenu } from "../utils/Settings.utils";

const SettingLayout = () => {
  const { user } = useSelector((state) => state.auth);

  const filteredSettings = settingsMenu.filter((item) => {
    if (item.path === "companies" && user?.userType !== "superAdmin") {
      return false;
    }
    return true;
  });

  return (
    <section className="flex flex-col lg:flex-row w-full gap-6 lg:gap-10">
      {/* LEFT COLUMN: NAV */}
      <div className="w-full lg:w-auto lg:min-w-[222px]">
        <div className="min-h-[120px] lg:min-h-[512px] p-4 rounded-[20px] gap-3 bg-white">
          <h1 className="font-outfit font-bold text-text-primary text-[18px] sm:text-[20px] mb-3">
            Settings
          </h1>

          {/* Mobile / tablet: horizontal nav */}
          <div className="flex lg:hidden flex-row gap-2 overflow-x-auto scrollbar-thin-primary pb-2">
            {filteredSettings.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `${
                    isActive
                      ? "text-primary bg-secondery"
                      : "text-text-secondary"
                  } flex items-center text-[14px] sm:text-[16px] font-medium font-outfit gap-2 rounded-[10px] px-3 py-2 flex-shrink-0 border border-border-color`
                }
              >
                <item.icon className="text-[16px]" />
                <span className="whitespace-nowrap">{item.label}</span>
              </NavLink>
            ))}
          </div>

          {/* Desktop: vertical nav */}
          <div className="hidden lg:flex flex-col gap-4 overflow-y-auto">
            {filteredSettings.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `${
                    isActive
                      ? "text-primary bg-secondery"
                      : "text-text-secondary"
                  } flex items-center text-[16px] font-medium font-outfit gap-[10px] rounded-[10px] p-[10px] border border-border-color`
                }
              >
                <item.icon />
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: CONTENT */}
      <div className="flex-1 w-full flex flex-col border border-border-color min-h-[300px] lg:min-h-[512px] rounded-[20px] p-4 sm:p-5 gap-[20px] bg-white">
        <Outlet />
      </div>
    </section>
  );
};

export default SettingLayout;
