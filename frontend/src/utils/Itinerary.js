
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
} from "react-icons/fa";
import { BiHotel } from "react-icons/bi";
import { accommodation,activity,flight,insurance,meal,transport } from "./ititneraryIcons";
const dayItineraryUtils = [
    {
        id: 1,
        label: "Add Accommodation Manually",
        label2: "Accommodation",
        icon:accommodation ,
    },
    {
        id: 2,
        label: "Add Activity Manually",
        label2: " Activity ",
        icon: activity,
    },
    {
        id: 3,
        label: "Add Transportation Manually",
        label2: " Transportation ",
        icon: transport,
    },
    {
        id: 4,
        label: "Add Insurance/Visa  Manually",
        label2: "Insurance/Visa",
        icon:insurance,
    },
    {
        id: 5,
        label: "Add Flight Manually",
        label2: "Flight",
        icon:flight,
    },


];

export { dayItineraryUtils }