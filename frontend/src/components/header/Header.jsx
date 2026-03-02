import React, { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout, setUser } from "../../redux/features/authSlice";

import { CiSearch } from "react-icons/ci";
import { FaAngleDown } from "react-icons/fa6";
import {
  FiBriefcase,
  FiHelpCircle,
  FiList,
  FiMap,
  FiUser,
  FiUsers,
} from "react-icons/fi";
import { GiHamburgerMenu } from "react-icons/gi";
import { LuNotepadText, LuSettings } from "react-icons/lu";
// import { useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { logo } from "../../assets/images/index.js";
import axiosInstance from "../../utils/axiosInstance.js";
import formatDate from "../../utils/formateDate.js";
import NotificationBar from "../majorComponent/NotificationBar.jsx";
import ProfileCard from "../majorComponent/ProfileCard.jsx";
import DashLine from "../minorComponent/DashLine.jsx";
import Button from "../ui/Button.jsx";
import OverlayContainer from "../ui/OverlayContainer.jsx";

const Header = ({ toggleMaximize }) => {
  const dispatch = useDispatch();
  const handleExitImpersonation = () => {
    const backup = localStorage.getItem("superadmin_backup");

    if (!backup) {
      // fallback safety
      dispatch(logout());
      window.location.href = "/login";
      return;
    }

    const superAdminAuth = JSON.parse(backup);

    //  Restore super admin
    dispatch(
      setUser({
        user: superAdminAuth.user,
        token: superAdminAuth.token,
        branches: superAdminAuth.branches,
        rolesByBranch: superAdminAuth.rolesByBranch,
      })
    );

    //  Cleanup
    localStorage.removeItem("superadmin_backup");

    // Back to dashboard
    window.location.href = "/";
  };

  const { user } = useSelector((state) => state.auth);
  const { activeBranch } = useSelector((state) => state.company);
  const navigate = useNavigate();
  const [searchCategory, setSearchCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [profileCard, setProfileCard] = useState(false);
  const [notificationBar, setNotificationBar] = useState(false);
  const [searchResult, setSearchResult] = useState({});
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const options = [
    { label: "All", value: "all", icon: <FiList /> },
    { label: "Queries", value: "queries", icon: <FiHelpCircle /> },
    { label: "Itineraries", value: "itineraries", icon: <FiMap /> },
    { label: "Clients", value: "clients", icon: <FiUsers /> },
    { label: "Agents", value: "agents", icon: <FiUser /> },
    { label: "Corporate", value: "corporate", icon: <FiBriefcase /> },
  ];

  const onCloseHandler = useCallback(() => {
    setProfileCard(false);
  }, []);

  useEffect(() => {
    if (search.length > 0) {
      const fetchSearchDetails = async () => {
        try {
          const res = await axiosInstance.get("dashboard/search", {
            params: { source: "all", searchTerm: search, branch: activeBranch },
          });
          setSearchResult(res?.data?.results);
        } catch (error) {
          console.error(error);
        }
      };
      fetchSearchDetails();
    }
  }, [search, activeBranch]);

  // Handle closing mobile search when clicking navigation
  const handleNavigation = (path) => {
    navigate(path);
    setSearch("");
    setMobileSearchOpen(false);
  };

  const renderSearchResults = () => (
    <div className="absolute top-[calc(100%+8px)] right-0 w-full md:w-[450px] bg-white border border-gray-100 shadow-xl rounded-2xl p-4 z-[200] max-h-[60vh] overflow-y-auto custom-scrollbar flex flex-col gap-4">
      {/* Queries */}
      {(searchCategory === "all" || searchCategory === "queries") && (
        <div className="flex flex-col gap-2 w-full">
          <h1 className="inline-flex items-center gap-2 text-text-primary font-bold text-[17px]">
            <FiHelpCircle className="text-primary" />
            Queries
          </h1>
          <div className="flex flex-col gap-1">
            {searchResult?.query?.length > 0 ? (
              searchResult.query.map((que, index) => (
                <React.Fragment key={`query-${index}`}>
                  <div
                    onClick={() => handleNavigation(`/queries/queries-details/${que?._id}`)}
                    className="hover:bg-primary/5 hover:text-primary rounded-xl p-3 cursor-pointer transition-colors group"
                  >
                    <h2 className="font-semibold text-gray-800 group-hover:text-primary">{que?.count}</h2>
                    <h4 className="text-sm text-gray-500 mt-1 flex flex-wrap items-center gap-2">
                      <span>{formatDate(que?.createdAt)}</span>
                      <span>-</span>
                      <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-md font-medium text-xs">
                        {que?.destination}
                      </span>
                    </h4>
                  </div>
                  {index < searchResult.query.length - 1 && <DashLine />}
                </React.Fragment>
              ))
            ) : (
              <div className="text-gray-400 italic text-sm px-2 py-1">No results found</div>
            )}
          </div>
        </div>
      )}

      {/* Itineraries */}
      {(searchCategory === "all" || searchCategory === "itineraries") && (
        <div className="flex flex-col gap-2 w-full">
          <h1 className="inline-flex items-center gap-2 text-text-primary font-bold text-[17px]">
            <FiMap className="text-primary" />
            Itineraries
          </h1>
          <div className="flex flex-col gap-1">
            {searchResult?.itinerary?.length > 0 ? (
              searchResult.itinerary.map((iti, index) => (
                <React.Fragment key={`iti-${index}`}>
                  <div
                    onClick={() => handleNavigation(`/itinerary-build/${iti?._id}`)}
                    className="hover:bg-primary/5 hover:text-primary rounded-xl p-3 cursor-pointer transition-colors group"
                  >
                    <h2 className="font-semibold text-gray-800 group-hover:text-primary">{iti?.itineraryName}</h2>
                    <h4 className="text-sm text-gray-500 mt-1">
                      - ₹{iti?.priceDetails?.finalPrice || 0}
                    </h4>
                  </div>
                  {index < searchResult.itinerary.length - 1 && <DashLine />}
                </React.Fragment>
              ))
            ) : (
              <div className="text-gray-400 italic text-sm px-2 py-1">No results found</div>
            )}
          </div>
        </div>
      )}

      {/* Clients */}
      {(searchCategory === "all" || searchCategory === "clients") && (
        <div className="flex flex-col gap-2 w-full">
          <h1 className="inline-flex items-center gap-2 text-text-primary font-bold text-[17px]">
            <FiUsers className="text-primary" />
            Clients
          </h1>
          <div className="flex flex-col gap-1">
            {searchResult?.client?.length > 0 ? (
              searchResult.client.map((cli, index) => (
                <React.Fragment key={`cli-${index}`}>
                  <div
                    onClick={() => handleNavigation(`/clients/${cli?._id}`)}
                    className="hover:bg-primary/5 hover:text-primary rounded-xl p-3 cursor-pointer transition-colors group"
                  >
                    <h2 className="font-semibold text-gray-800 group-hover:text-primary">
                      {cli?.firstName} {cli?.lastName}
                    </h2>
                  </div>
                  {index < searchResult.client.length - 1 && <DashLine />}
                </React.Fragment>
              ))
            ) : (
              <div className="text-gray-400 italic text-sm px-2 py-1">No results found</div>
            )}
          </div>
        </div>
      )}

      {/* Agents */}
      {(searchCategory === "all" || searchCategory === "agents") && (
        <div className="flex flex-col gap-2 w-full">
          <h1 className="inline-flex items-center gap-2 text-text-primary font-bold text-[17px]">
            <FiUser className="text-primary" />
            Agents
          </h1>
          <div className="flex flex-col gap-1">
            {searchResult?.agent?.length > 0 ? (
              searchResult.agent.map((agen, index) => (
                <React.Fragment key={`agen-${index}`}>
                  <div
                    onClick={() => handleNavigation(`/agents/${agen?._id}`)}
                    className="hover:bg-primary/5 hover:text-primary rounded-xl p-3 cursor-pointer transition-colors group"
                  >
                    <h2 className="font-semibold text-gray-800 group-hover:text-primary">
                      {agen?.firstName} {agen?.lastName}
                    </h2>
                  </div>
                  {index < searchResult.agent.length - 1 && <DashLine />}
                </React.Fragment>
              ))
            ) : (
              <div className="text-gray-400 italic text-sm px-2 py-1">No results found</div>
            )}
          </div>
        </div>
      )}

      {/* Corporate */}
      {(searchCategory === "all" || searchCategory === "corporate") && (
        <div className="flex flex-col gap-2 w-full">
          <h1 className="inline-flex items-center gap-2 text-text-primary font-bold text-[17px]">
            <FiBriefcase className="text-primary" />
            Corporate
          </h1>
          <div className="flex flex-col gap-1">
            {searchResult?.corporate?.length > 0 ? (
              searchResult.corporate.map((cor, index) => (
                <React.Fragment key={`cor-${index}`}>
                  <div
                    onClick={() => handleNavigation(`/corporate/${cor?._id}`)}
                    className="hover:bg-primary/5 hover:text-primary rounded-xl p-3 cursor-pointer transition-colors group"
                  >
                    <h2 className="font-semibold text-gray-800 group-hover:text-primary">
                      {cor?.firstName} {cor?.lastName}
                    </h2>
                  </div>
                  {index < searchResult.corporate.length - 1 && <DashLine />}
                </React.Fragment>
              ))
            ) : (
              <div className="text-gray-400 italic text-sm px-2 py-1">No results found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      <header className="flex flex-row gap-4 lg:gap-8 justify-between h-[79px] bg-white items-center border-b border-gray-100 w-full fixed top-0 z-[90] px-3 sm:px-4 md:px-6 shadow-sm">
        {/* Left Nav */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <button className="block lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer" onClick={toggleMaximize}>
            <GiHamburgerMenu size={22} />
          </button>
          <Link className="flex items-center" to={"/"}>
            <img className="w-[130px] sm:w-[150px] lg:w-[189px] h-auto object-contain" src={logo} alt="Travool" />
          </Link>
        </div>

        {/* Right Nav */}
        <div className="flex flex-1 items-center justify-end gap-2 sm:gap-4 md:gap-6 min-w-0">

          {/* SEARCH DESKTOP (Hidden on mobile) */}
          <div className="hidden md:flex flex-1 max-w-[500px] justify-end relative h-11">
            <div className="flex w-full items-center bg-gray-50 border border-gray-200 rounded-xl focus-within:bg-white focus-within:border-primary focus-within:shadow-sm focus-within:ring-2 focus-within:ring-primary/10 transition-all z-10 w-full">
              {/* Category Dropdown */}
              <div className="relative h-full border-r border-gray-200 shrink-0">
                <button
                  id="searchCategory"
                  onClick={(e) => { e.stopPropagation(); setOpen(!open); }}
                  className="flex items-center gap-2 h-full px-3 text-sm font-medium text-gray-700 bg-transparent hover:bg-gray-100/50 rounded-l-xl capitalize transition-colors"
                >
                  <span className="hidden lg:inline">{options.find(o => o.value === searchCategory)?.label || searchCategory}</span>
                  <span className="lg:hidden">{options.find(o => o.value === searchCategory)?.icon}</span>
                  <FaAngleDown className={`text-gray-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
                </button>

                <OverlayContainer onClose={(e) => { try { e.stopPropagation(); setOpen(false); } catch (error) { } }}>
                  {open && (
                    <div className="absolute top-[calc(100%+8px)] left-0 w-48 bg-white border border-gray-100 shadow-lg rounded-xl p-2 z-[100] flex flex-col gap-1 origin-top-left">
                      {options.map((option) => (
                        <button
                          key={option.value}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSearchCategory(option.value);
                            setOpen(false);
                          }}
                          className={`flex items-center w-full text-left gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${searchCategory === option.value
                            ? "bg-primary/10 text-primary"
                            : "text-gray-600 hover:bg-gray-50"
                            }`}
                        >
                          <span className={`${searchCategory === option.value ? "text-primary" : "text-gray-400"}`}>{option.icon}</span>
                          {option.label}
                        </button>
                      ))}
                    </div>
                  )}
                </OverlayContainer>
              </div>

              {/* Input */}
              <div className="flex-1 flex items-center h-full px-3 relative min-w-0">
                <CiSearch className="size-5 text-gray-400 shrink-0" />
                <input
                  className="w-full h-full bg-transparent border-none outline-none px-2 text-sm text-gray-700 placeholder:text-gray-400 min-w-0"
                  type="text"
                  placeholder="Search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            {/* Render Search Results Popup */}
            {search.length > 0 && renderSearchResults()}
          </div>

          {/* SEARCH MOBILE ICON */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-primary hover:bg-primary/10 rounded-full transition-colors flex shrink-0"
            onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
          >
            <CiSearch size={24} />
          </button>

          {/* Mobile Search Overlay Wrapper (If toggled open on mobile) */}
          {mobileSearchOpen && (
            <div className="md:hidden absolute top-[79px] left-0 w-full bg-white border-b border-gray-100 shadow-sm p-3 z-[150] flex flex-col gap-2">
              <div className="flex w-full items-center bg-gray-50 border border-gray-200 rounded-xl h-11 focus-within:border-primary transition-all">
                {/* Input */}
                <div className="flex-1 flex items-center h-full px-3 relative min-w-0 flex-row">
                  <CiSearch className="size-5 text-gray-400 shrink-0" />
                  <input
                    autoFocus
                    className="w-full h-full bg-transparent border-none outline-none px-2 text-sm text-gray-700 placeholder:text-gray-400 min-w-0"
                    type="text"
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  {search && (
                    <button onClick={() => setSearch('')} className="p-1 px-[10px] text-gray-400 hover:text-gray-600 rounded-full">
                      X
                    </button>
                  )}
                </div>
              </div>
              {search.length > 0 && renderSearchResults()}
            </div>
          )}

          {/* Quick Nav Icons */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <NavLink
              to="/expenses"
              className={({ isActive }) =>
                `flex items-center gap-2 p-2 rounded-xl transition-colors ${isActive ? "text-primary bg-primary/10" : "text-gray-600 hover:bg-gray-100 hover:text-primary"}`
              }
              title="Company Expenses"
            >
              <LuNotepadText className="size-5 sm:size-6" />
              <span className="hidden md:block text-sm font-medium whitespace-nowrap">Expenses</span>
            </NavLink>

            {((user.userType === "admin" || user.userType === "manager") || user.userType === "superAdmin") && (
              <NavLink
                to="/setting"
                className={({ isActive }) =>
                  `flex items-center gap-2 p-2 rounded-xl transition-colors ${isActive ? "text-primary bg-primary/10" : "text-gray-600 hover:bg-gray-100 hover:text-primary"}`
                }
                title="Settings"
              >
                <LuSettings className="size-5 sm:size-6" />
                <span className="hidden md:block text-sm font-medium whitespace-nowrap">Setting</span>
              </NavLink>
            )}
          </div>

          {/* Exit Impersonation */}
          {user?.impersonated && (
            <button
              onClick={handleExitImpersonation}
              className="hidden md:flex items-center px-4 py-2 rounded-lg bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 hover:border-red-300 transition-colors text-sm font-medium whitespace-nowrap shrink-0"
            >
              Exit Impersonation
            </button>
          )}

          {/* Profile Section */}
          <div className="relative shrink-0 pl-1 sm:pl-2 border-l border-gray-200">
            <OverlayContainer onClose={onCloseHandler}>
              <div className="relative">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setProfileCard((prev) => !prev);
                  }}
                  className="flex items-center gap-2 sm:gap-3 p-1 rounded-full hover:bg-gray-50 transition-colors focus:outline-none border-none text-left"
                >
                  <span className="h-9 w-9 sm:h-[42px] sm:w-[42px] bg-primary rounded-full flex items-center justify-center font-bold text-sm sm:text-base text-white shrink-0 shadow-sm border border-primary/20">
                    {user?.firstName?.[0]?.toUpperCase() || "U"}
                  </span>
                  <div className="hidden lg:flex flex-col items-start min-w-0">
                    <h1 className="font-bold text-text-primary text-sm leading-tight truncate max-w-[140px]">
                      {user?.firstName} {user?.lastName}
                    </h1>
                    <span className="text-xs text-gray-500 truncate max-w-[140px] leading-tight">
                      {user?.email}
                    </span>
                  </div>
                </button>

                {profileCard && (
                  <div className="absolute right-0 -top-9 z-[200]">
                    <ProfileCard onClose={onCloseHandler} />
                  </div>
                )}
              </div>
            </OverlayContainer>
          </div>
        </div>
      </header>

      {notificationBar && (
        <NotificationBar onClose={() => setNotificationBar(false)} />
      )}
    </>
  );
};

export default Header;