import {
  LuSettings2, // Organisation Setting - (Lucide)
  LuSlidersHorizontal, // Default Setting - (Lucide)
  LuSettings, // Admin Setting - (Lucide)
  LuClipboardList, // Package Inclusions - (Lucide)
  // Automation - (Lucide)
  LuHexagon, // Branch Setting - (Lucide)
  LuUsers, // Roles - (Lucide)
  LuCode, // API Docs. - (Lucide)
} from "react-icons/lu";
import { HiBuildingLibrary } from "react-icons/hi2";

import { PiUsersThreeLight } from "react-icons/pi"; // Team Management - (Line Awesome)
import { FaCreditCard } from "react-icons/fa";
import { RiRobot2Line } from "react-icons/ri";

const settingsMenu = [
  {
    icon: PiUsersThreeLight,
    path: "team-management",
    label: "Team Management",
  },
  { icon: LuSettings2, path: "organisation", label: "Organisation Setting" },
  { icon: HiBuildingLibrary, path: "companies", label: "Companies" },
  { icon: LuSlidersHorizontal, path: "default", label: "Default Setting" },
  { icon: LuSettings, path: "admin", label: "Admin Setting" },
  { icon: LuClipboardList, path: "package", label: "Package Inclusions" },
  // { icon: LuCode, path: "automation", label: "Automation" },
  { icon: LuHexagon, path: "branch", label: "Branch Setting" },
  { icon: LuUsers, path: "roles", label: "Roles" },
  { icon: LuSettings2, path: "api-docs", label: "API Docs" },
  { icon: RiRobot2Line, path: "whatsapp-bot", label: "WhatsApp Bot" },
  { icon: FaCreditCard, path: "payment-gateway", label: "Payment Gateway" },
  // { icon: LuCode, path: "api", label: "API Docs" },
];

// icons
import {
  FaUsers, // Suppliers
  FaMapMarkedAlt, // Destinations
  FaBed, // Room Type / Hotel
  FaUtensils, // Meal Plan
  FaHotel, // Hotel
  FaRunning, // Activity
  FaCar, // Transfer
  FaRegCalendarAlt, // Day Itinerary
  FaClipboardList, // Lead Source
  FaBoxOpen, // Package Theme
  FaEnvelope, // Mail Setting
  FaCloudSun, // Weather Setting
  FaMoneyBillWave, // Currency
  FaRupeeSign,
  FaMailchimp,
} from "react-icons/fa";
import { BiSolidDoorOpen } from "react-icons/bi";

const adminSettinngSubRoutes = [
  {
    icon: FaUsers,
    title: "Suppliers",
    path: "/setting/admin/suppliers",
  },
  {
    icon: FaMapMarkedAlt,
    title: "Destinations",
    path: "/setting/admin/destinations",
  },
  {
    icon: BiSolidDoorOpen,
    title: "Room Type",
    path: "/setting/admin/room-type",
  },
  {
    icon: FaUtensils,
    title: "Meal Plan",
    path: "/setting/admin/meal-plan",
  },
  {
    icon: FaBed,
    title: "Hotel",
    path: "/setting/admin/hotel",
  },
  {
    icon: FaRunning,
    title: "Activity",
    path: "/setting/admin/activity",
  },
  {
    icon: FaCar,
    title: "Transfer",
    path: "/setting/admin/transfer",
  },
  {
    icon: FaRupeeSign,
    title: "Tax",
    path: "/setting/admin/tax",
  },
  // {
  //   icon: FaRegCalendarAlt,
  //   title: "Day Itinerary",
  //   path: "/setting/admin/day-itinerary",
  // },
  {
    icon: FaClipboardList,
    title: "Lead Source",
    path: "/setting/admin/lead-source",
  },
  // {
  //   icon: FaEnvelope,
  //   title: "Mail Setting",
  //   path: "/setting/admin/mail-setting",
  // },
  {
    icon: FaCloudSun,
    title: "Weather Setting",
    path: "/setting/admin/weather-setting",
  },
  {
    icon: FaMoneyBillWave,
    title: "Currency",
    path: "/setting/admin/currency",
  },
  {
    icon: FaMailchimp,
    title: "Email Templates",
    path: "/setting/admin/email-template",
  },
];

export { settingsMenu, adminSettinngSubRoutes };
