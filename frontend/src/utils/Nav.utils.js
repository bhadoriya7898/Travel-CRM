import { HiOutlineViewGrid } from "react-icons/hi";
import { LuClipboardPlus } from "react-icons/lu";
import { CiViewList } from "react-icons/ci";
import { LiaUserTagSolid } from "react-icons/lia";
import { LiaUserTieSolid } from "react-icons/lia";
import { TbBuildings } from "react-icons/tb";
import { HiOutlineDocumentReport } from "react-icons/hi";

const NavItems = [
  {
    title: "Dashboard",
    icon: HiOutlineViewGrid,
    path: "/",
  },
  {
    title: "Queries",
    icon: LuClipboardPlus,
    path: "/queries",
  },
  {
    title: "Itineraries",
    icon: CiViewList,
    path: "/itineraries",
  },
  {
    title: "Clients",
    icon: LiaUserTagSolid,
    path: "/clients",
  },
  {
    title: "Agents",
    icon: LiaUserTieSolid,
    path: "/agents",
  },
  {
    title: "Corporate",
    icon: TbBuildings,
    path: "/corporate",
  },
  {
    title: "Report",
    icon: HiOutlineDocumentReport,
    path: "/report/attendance",
    subNav: [
      {
        title: "Profit / Loss Report",
        path: "/report/profit-loss",
      },
      {
        title: "Attendance Report",
        path: "/report/attendance",
      },
      {
        title: "Notes Report",
        path: "/report/notes",
      },
      {
        title: "Collection Report",
        path: "/report/collection",
      },
      {
        title: "Tours Report",
        path: "/report/tours",
      },
      {
        title: "Task's Report",
        path: "/report/tasks-followups",
      },
      {
        title: "MIS Report",
        path: "/report/mis",
      },
    ],
  },
];

export { NavItems };
