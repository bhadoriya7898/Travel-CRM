import { useEffect, useState } from "react";
import axiosInstance from "../../utils/axiosInstance.js";
import { FaAngleDown } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { hideLoader, showLoader } from "../../redux/features/loaderSlice.js";
import { setActiveCompany, clearActiveCompany, setActiveBranch, clearActiveBranch } from "../../redux/features/companySlice";
import OverlayContainer from "./OverlayContainer.jsx";

const BranchSelector = ({
  className = "",
  selectedBranch,
  setSelectedBranch,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [branches, setBranches] = useState([]);

  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchBranches = async () => {
      const res = await axiosInstance.get("/branches/get");
      const list = res.data?.branches || [];

      if (list.length === 0) {
        setBranches([]);
        setSelectedBranch(null);
        dispatch(clearActiveBranch());
        return;
      }

      setBranches(list);
      setSelectedBranch(list[0]);
      dispatch(setActiveBranch(list[0]._id));
    };

    const fetchCompanies = async () => {
      const res = await axiosInstance.get("/companies/all");

      const companies =
        res.data?.admins
          ?.map((a) => a.company)
          ?.filter(Boolean) || [];

      if (companies.length === 0) {
        setBranches([]);
        setSelectedBranch(null);
        dispatch(clearActiveCompany());
        return;
      }

      setBranches(companies);
      setSelectedBranch(companies[0]);
      dispatch(setActiveCompany(companies[0]._id));
    };

    const loadData = async () => {
      try {
        dispatch(showLoader());

        if (user?.userType === "superAdmin") {
          await fetchCompanies();
        } else if (user?.userType === "admin") {
          await fetchBranches();
        } else {
          if (user?.branch) {
            setBranches([user.branch]);
            setSelectedBranch(user.branch);
            const branchId = typeof user.branch === 'string' ? user.branch : user.branch._id;
            dispatch(setActiveBranch(branchId));
          }
        }
      } catch (error) {
        console.error("BranchSelector error:", error);
      } finally {
        dispatch(hideLoader());
      }
    };

    if (user?.userType) {
      loadData();
    }
  }, [user?.userType]);

  return (
    <OverlayContainer onClose={() => setIsOpen(false)}>
      <div className={`relative w-full ${className}`}>
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="border border-border-color rounded-lg min-h-[40px] w-full bg-white flex justify-between items-center px-3 py-2 text-sm sm:text-base gap-2"        >
          <span className="truncate text-left flex-1">
            {selectedBranch?.name ||
              (user?.userType === "superAdmin"
                ? "Select Company"
                : "Select Branch")}
          </span>
          <FaAngleDown />
        </button>

        {isOpen && (
          <div className="absolute mt-2 w-full bg-white border rounded-lg p-2 z-50 flex flex-col gap-[10px] max-h-60 overflow-auto">
            {branches?.length > 0 ? (
              branches.map((branch) => (
                <div
                  key={branch?._id}
                  onClick={() => {
                    if (!branch?._id) return;

                    setSelectedBranch(branch);
                    setIsOpen(false);

                    if (user?.userType === "superAdmin") {
                      dispatch(setActiveCompany(branch._id));
                    } else if (user?.userType === "admin") {
                      dispatch(setActiveBranch(branch._id));
                    } else {
                      dispatch(setActiveBranch(branch._id));
                    }
                  }}
                  className={`px-4 py-2 rounded cursor-pointer ${selectedBranch?._id === branch?._id
                    ? "bg-primary text-white"
                    : "hover:bg-gray-100"
                    }`}
                >
                  {branch?.name || "Unnamed"}
                </div>
              ))
            ) : (
              <div className="px-4 py-2 text-gray-500 text-sm">
                {user?.userType === "superAdmin"
                  ? "No companies available"
                  : "No branches available"}
              </div>
            )}
          </div>
        )}
      </div>
    </OverlayContainer>
  );
};

export default BranchSelector;
