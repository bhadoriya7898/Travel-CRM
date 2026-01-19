import { NavLink } from "react-router-dom";
import { adminSettinngSubRoutes } from "../../utils/Settings.utils";

const AdminSetting = () => {
  return (
    <>
      <div className="flex w-full justify-between items-center mb-4">
        <h1 className="font-outfit font-semibold text-[24px] text-text-primary">
          Admin Settings
        </h1>
      </div>
      <div className="flex flex-col gap-[15px] pl-[20px]">
        <h3 className="font-semibold font-outfit text-[20px] text-text-primary">
          System Masters
        </h3>
        <p className="font-medium font-outfit text-[18px] text-text-secondary">
          All settings related to system masters like your contracted hotels,
          transfers, activities.
        </p>
        <div className="w-full flex flex-wrap gap-[25px]">
          {adminSettinngSubRoutes.map((subRoute) => (
            <NavLink
              key={subRoute.path}
              className={
                "w-[210px] h-[48px] rounded-[10px] p-[10px] flex items-center flex-row gap-[10px] bg-primary/10 font-outfit font-medium text-[20px] text-text-primary"
              }
              to={subRoute.path}
            >
              <subRoute.icon />
              {subRoute.title}
            </NavLink>
          ))}
        </div>
      </div>
    </>
  );
};

export default AdminSetting;
