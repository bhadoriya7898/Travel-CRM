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
  const navigate = useNavigate();
  const [searchCategory, setSearchCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [profileCard, setProfileCard] = useState(false);
  const [notificationBar, setNotificationBar] = useState(false);
  const [searchResult, setSearchResult] = useState({});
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
            params: { source: "all", searchTerm: search },
          });
          console.log(res.data.results);
          setSearchResult(res?.data?.results);
        } catch (error) {
          console.error(error);
        }
      };
      fetchSearchDetails();
    }
  }, [search]);


  return (
    <>
      <div className="flex flex-row  justify-between h-[79px] bg-white items-center border-border-color border-1 w-full  fixed z-[90]">
        {/* Left Nav */}
        <div className="w-[371px] flex items-center pl-[10px] gap-[20px]">
          <div className="block lg:hidden " onClick={toggleMaximize}>
            <GiHamburgerMenu />
          </div>
          <div className="">
            <Link className="hidden lg:flex" to={"/"}>
              <img className="w-[189px]" src={logo} alt="Travool" />
            </Link>
          </div>
        </div>

        {/* Right Nav */}
        <div className="w-[761px] flex flex-row items-center justify-end gap-[40px] h-[51px] pr-[10px]">
          {/* first div Which Include All button and Input Search Box in Right Nav */}
          <div className="hidden md:flex flex-row gap-[10px] h-[46px] ">
            {/* Search Category   Selector */}
            <span className="rounded-[10px] h-full">
              <Button
                id="searchCategory"
                onClick={() => setOpen(!open)}
                className="border-border-color border-1 rounded h-full w-[67px] text-wrap bg-white capitalize"
              >
                {searchCategory} <FaAngleDown />
              </Button>

              <OverlayContainer
                onClose={(e) => {
                  try {
                    e.stopPropagation();
                    setOpen(false);
                    // eslint-disable-next-line no-unused-vars
                  } catch (error) {
                    // Empty
                  }
                }}
              >
                {open && (
                  <div className="flex flex-col gap-[10px] w-[185px] h-[310px]  absolute mt-2 bg-white  border-1 border-border-color rounded-[10px]  p-2 z-50">
                    {options.map((option) => (
                      <div
                        key={option.label}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSearchCategory(option.value);
                          setOpen(false);
                        }}
                        className={`flex items-center rounded-[10px] gap-[10px] px-4 py-2 cursor-pointer transition-colors ${searchCategory === option.value
                            ? "bg-primary text-white"
                            : "hover:bg-gray-100"
                          }`}
                      >
                        {option.icon}
                        {option.label}
                      </div>
                    ))}
                  </div>
                )}
              </OverlayContainer>
            </span>

            <span className="w-[296px] h-full border-1 border-border-color   md:flex  flex-row p-[11px] rounded-[10px] relative">
              <span className="pr-[11px] ">
                <CiSearch className="size-[24px] " />
              </span>
              <input
                className=" h-full w-full decoration-0 border-none outline-none"
                type="text"
                placeholder="Search"
                onChange={(e) => setSearch(e.target.value)}
              />
              {search.length > 0 && (
                <div className="absolute mt-[40px] border-1 border-border-color bg-white p-[10px] rounded-[10px] min-w-[500px] max-w-[80%] max-h-[50vh] overflow-y-scroll w-[500px] flex  flex-col gap-[20px]">
                  {(searchCategory === "all" ||
                    searchCategory === "queries") && (
                      <div className="flex flex-col gap-[10px] w-full">
                        <h1 className="inline-flex items-center gap-[5px] text-text-primary font-bold text-[18px]">
                          <FiHelpCircle />
                          Queries
                        </h1>

                        <div className="flex flex-col gap-[5px] ">
                          {searchResult?.query?.length > 0 ? (
                            searchResult?.query?.map((que) => (
                              <>
                                <div
                                  onClick={() => {
                                    navigate(
                                      `/queries/queries-details/${que?._id}`
                                    );
                                    setSearch("");
                                  }}
                                  className="hover:bg-primary hover:text-white rounded-[10px] p-[4px] cursor-pointer"
                                >
                                  <h2>{que?.count}</h2>
                                  <h4>
                                    {formatDate(que?.createdAt)}-{" "}
                                    <span className="bg-primary text-white p-[2px] rounded-[10px]">
                                      {que?.destination}
                                    </span>
                                  </h4>
                                </div>
                                <DashLine />
                              </>
                            ))
                          ) : (
                            <div className="text-gray-500 italic text-center py-2">
                              No results found
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                  {(searchCategory === "all" ||
                    searchCategory === "itineraries") && (
                      <div className="flex flex-col gap-[10px] ">
                        <h1 className="inline-flex items-center gap-[5px] text-text-primary font-bold text-[18px]">
                          <FiHelpCircle />
                          Itineraries
                        </h1>

                        <div className="flex flex-col gap-[5px] ">
                          {searchResult?.itinerary?.length > 0 ? (
                            searchResult?.itinerary?.map((iti) => (
                              <>
                                <div
                                  onClick={() => {
                                    navigate(`/itinerary-build/${iti?._id}`);
                                    setSearch("");
                                  }}
                                  className="hover:bg-primary hover:text-white rounded-[10px] p-[4px] cursor-pointer"
                                >
                                  <h2>{iti?.itineraryName}</h2>
                                  <h4>
                                    {/* {iti?.destinations[-1]} */}
                                    {"- ₹"}
                                    {iti?.priceDetails?.finalPrice || 0}
                                  </h4>
                                </div>
                                <DashLine />
                              </>
                            ))
                          ) : (
                            <div className="text-gray-500 italic text-center py-2">
                              No results found
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  {(searchCategory === "all" ||
                    searchCategory === "clients") && (
                      <div className="flex flex-col gap-[10px]">
                        <h1 className="inline-flex items-center gap-[5px] text-text-primary font-bold text-[18px]">
                          <FiHelpCircle />
                          Clients
                        </h1>

                        <div className="flex flex-col gap-[5px] ">
                          {searchResult?.client?.length > 0 ? (
                            searchResult?.client?.map((cli) => (
                              <>
                                <div
                                  onClick={() => {
                                    navigate(`/clients/${cli?._id}`);
                                    setSearch("");
                                  }}
                                  className="hover:bg-primary hover:text-white rounded-[10px] p-[4px] cursor-pointer"
                                >
                                  <h2>
                                    {cli?.firstName} {cli?.lastName}
                                  </h2>
                                </div>
                                <DashLine />
                              </>
                            ))
                          ) : (
                            <div className="text-gray-500 italic text-center py-2">
                              No results found
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  {(searchCategory === "all" ||
                    searchCategory === "agents") && (
                      <div className="flex flex-col gap-[10px]">
                        <h1 className="inline-flex items-center gap-[5px] text-text-primary font-bold text-[18px]">
                          <FiHelpCircle />
                          Agents
                        </h1>

                        <div className="flex flex-col gap-[5px] ">
                          {searchResult?.agent?.length > 0 ? (
                            searchResult?.agent?.map((agen) => (
                              <>
                                <div
                                  onClick={() => {
                                    navigate(`/agents/${agen?._id}`);
                                    setSearch("");
                                  }}
                                  className="hover:bg-primary hover:text-white rounded-[10px] p-[4px] cursor-pointer"
                                >
                                  <h2>
                                    {agen?.firstName} {agen?.lastName}
                                  </h2>
                                </div>
                                <DashLine />
                              </>
                            ))
                          ) : (
                            <div className="text-gray-500 italic text-center py-2">
                              No results found
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  {(searchCategory === "all" ||
                    searchCategory === "corporate") && (
                      <div className="flex flex-col gap-[10px]">
                        <h1 className="inline-flex items-center gap-[5px] text-text-primary font-bold text-[18px] ">
                          <FiHelpCircle />
                          Corporate
                        </h1>

                        <div className="flex flex-col gap-[5px] ">
                          {searchResult?.corporate?.length > 0 ? (
                            searchResult.corporate.map((cor, index) => (
                              <React.Fragment key={index}>
                                <div
                                  onClick={() => {
                                    navigate(`/corporate/${cor?._id}`);
                                    setSearch("");
                                  }}
                                  className="hover:bg-primary hover:text-white rounded-[10px] p-[4px] cursor-pointer"
                                >
                                  <h2>
                                    {cor?.firstName} {cor?.lastName}
                                  </h2>
                                </div>
                                <DashLine />
                              </React.Fragment>
                            ))
                          ) : (
                            <div className="text-gray-500 italic text-center py-2">
                              No results found
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                </div>
              )}
            </span>
          </div>

          <div className="flex items-center flex-row gap-[16px] ">
            <NavLink
              to="/expenses"
              className={({ isActive }) =>
                `flex items-center gap-2 min-w-[24px] ${isActive ? "text-primary bg-accent  rounded-[10px] p-1" : ""
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <LuNotepadText className="size-[24px]" />
                  {isActive && (
                    <span className="whitespace-nowrap  hidden md:block">
                      Company Expenses
                    </span>
                  )}
                </>
              )}
            </NavLink>

            {((user.userType === "admin" || user.userType === "manager") || user.userType === "superAdmin") && (
              <NavLink
                to="/setting"
                className={({ isActive }) =>
                  `flex items-center gap-2 min-w-[24px] ${isActive ? "text-primary bg-accent  rounded-[10px] p-1" : ""
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <LuSettings className="size-[24px]" />
                    {isActive && (
                      <span className="whitespace-nowrap hidden md:block ">
                        Setting
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            )}
          </div>
          {/* Exit Impersonation (ONLY for superAdmin impersonation) */}
          {user?.impersonated && (
            <button
              onClick={handleExitImpersonation}
              className="hidden md:flex items-center
               px-4 py-2 rounded-lg
               bg-red-100 text-red-600
               border border-red-300
               hover:bg-red-200 transition
               text-sm font-medium"
            >
              Exit Impersonation
            </button>
          )}


          <OverlayContainer onClose={onCloseHandler}>
            <div className="relative">
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setProfileCard((prev) => !prev);
                }}
                className="flex flex-row gap-[12px] items-center cursor-pointer "
              >
                <span className="h-[42px] w-[42px] bg-primary rounded-full flex items-center justify-center text-secondery">
                  {user.firstName[0]}
                </span>
                <span className="hidden lg:flex flex-col ">
                  <h1 className="font-bold text-text-primary text-[16px]">
                    {`${user?.firstName} ${user?.lastName}`}
                  </h1>
                  <span className="text-[16px]">
                    <p>
                      Email:<span className="text-primary">{user?.email}</span>
                    </p>
                  </span>
                </span>
              </div>

              {profileCard && (
                <div className="absolute right-0 -top-9">
                  <ProfileCard onClose={onCloseHandler} />
                </div>
              )}
            </div>
          </OverlayContainer>
        </div>
      </div>

      {notificationBar && (
        <NotificationBar onClose={() => setNotificationBar(false)} />
      )}
    </>
  );
};

export default Header;
