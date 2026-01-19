import { NavLink, useLocation } from "react-router-dom";
import { NavItems } from "../../utils/Nav.utils.js";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import { useEffect, useState } from "react";

const SideNav = ({ isMaximize = 0, toggleMaximize }) => {
  const [subNavMenu, setSubNavMenu] = useState(null);
  const location = useLocation();

  // 1. Determine if we are currently inside any report sub-route
  const isReportPathActive = () => {
    const reportItem = NavItems.find((nav) => nav.title === "Report");
    return reportItem?.subNav?.some(
      (subItem) => subItem?.path && location.pathname.startsWith(subItem.path)
    );
  };

  // 2. Click handler for the Parent "Report" Label
  const handleLabelClick = (item, event) => {
    if (item.title === "Report") {
      event.preventDefault();
      setSubNavMenu(subNavMenu === "Report" ? null : "Report");
    } else {
      setSubNavMenu(null);
    }
  };

  // 3. Sync State with URL & Auto-Expand ONLY on Large Screens
  useEffect(() => {
    if (isReportPathActive()) {
      setSubNavMenu("Report");
      // CHANGE: Only auto-expand on Large Desktop (width >= 1024px)
      if (!isMaximize && window.innerWidth >= 1024) {
        toggleMaximize();
      }
    }
  }, [location.pathname]);

  useEffect(() => {
    const handleMobileClose = () => {
      if (window.innerWidth < 1024 && isMaximize) {
        toggleMaximize();
      }
    };
    handleMobileClose();
  }, [location]);

  return (
    <>
      {isMaximize && (
        <div
          onClick={toggleMaximize}
          className="lg:hidden fixed inset-0 z-[75] backdrop-blur-sm transition-opacity bg-black/20"
        />
      )}

      <aside
        className={`
          fixed left-0 h-full bg-white z-[80] border-r border-border-color
          transition-all duration-300 ease-in-out shadow-lg lg:shadow-none
          overflow-y-auto overflow-x-hidden scrollbar-none
          ${isMaximize ? "w-[280px]" : "w-0 lg:w-[90px]"}
          ${isMaximize ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          p-2 pr-[20px] 
          flex flex-row items-start
        `}
      >
        <div className="flex flex-row w-full">
          {/* Icons Column */}
          <div className="flex flex-col items-center gap-[17px] min-w-[54px]">
            {NavItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className="flex items-center justify-center min-h-[44px]"
              >
                {({ isActive }) => {
                  const currentActive =
                    item.title === "Report" ? isReportPathActive() : isActive;
                  return (
                    <span
                      className={`flex items-center justify-center h-[43px] w-[43px] rounded-full p-[7px] text-[20px] ${
                        currentActive
                          ? "bg-secondery text-primary"
                          : "text-text-secondary "
                      }`}
                    >
                      <item.icon className="h-full w-full " />
                    </span>
                  );
                }}
              </NavLink>
            ))}
          </div>

          {/* Divider Column */}
          {isMaximize && (
            <div className="border-r border-border-color mx-[10px] min-h-[90vh]" />
          )}

          {/* Labels Column */}
          <div
            className={`flex flex-col gap-[17px] pl-[5px] w-full ${
              isMaximize ? "opacity-100" : "opacity-0 hidden"
            }`}
            style={{ overflow: "visible" }}
          >
            {NavItems.map((item) => {
              const currentActive =
                item.title === "Report"
                  ? isReportPathActive()
                  : location.pathname === item.path;

              // Check if item has sub-navigation
              const hasSubNav = item.subNav && item.subNav.length > 0;

              // Common inner content
              const InnerContent = (
                <span
                  className={`block p-[7px] rounded-[10px] cursor-pointer text-[20px] font-outfit whitespace-nowrap ${
                    currentActive && !item.subNav
                      ? "bg-secondery text-primary font-bold "
                      : "font-medium text-text-secondary"
                  }`}
                >
                  {item.title}

                  {/* Submenu Logic */}
                  {item.title === "Report" && subNavMenu === "Report" && (
                    <div className="flex flex-col gap-[12px] mt-[10px] mb-[40px] pl-[10px] cursor-pointer flex-wrap border-l-1 border-border-color max-w-full">
                      {item.subNav.map((subItem) => (
                        <NavLink
                          key={subItem.path}
                          to={subItem.path}
                          className={({ isActive }) =>
                            `${
                              isActive
                                ? "text-primary font-semibold"
                                : "text-text-secondary"
                            } 
                             font-outfit text-[16px] max-w-full hover:text-primary transition-colors block py-1`
                          }
                        >
                          {subItem.title}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </span>
              );

              return (
                <div key={item.path} className="min-h-[44px] rounded-[10px]">
                  {hasSubNav ? (
                    <div onClick={(e) => handleLabelClick(item, e)}>
                      {InnerContent}
                    </div>
                  ) : (
                    <NavLink
                      to={item.path}
                      onClick={(e) => handleLabelClick(item, e)}
                    >
                      {InnerContent}
                    </NavLink>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Chevron Trigger */}
        <div
          onClick={toggleMaximize}
          className="absolute top-4 -right-3 p-1.5 border border-border-color rounded-full bg-white cursor-pointer z-[100] shadow-sm hover:bg-gray-50"
        >
          {isMaximize ? (
            <MdChevronLeft size={20} />
          ) : (
            <MdChevronRight size={20} />
          )}
        </div>
      </aside>
    </>
  );
};

export default SideNav;
