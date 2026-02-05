import { useEffect, useState } from "react";
import axiosInstance from "../../utils/axiosInstance";
import { FaAngleDown } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { hideLoader, showLoader } from "../../redux/features/loaderSlice";
import { setUser } from "../../redux/features/authSlice";
import OverlayContainer from "./OverlayContainer";

const CompanySelector = ({ className = "" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [companies, setCompanies] = useState([]);

  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    if (user?.userType !== "superAdmin") return;

    const fetchCompanies = async () => {
      try {
        dispatch(showLoader());

        const res = await axiosInstance.get("/companies/all");

        const list =
          res.data?.admins
            ?.map((a) => a.company)
            ?.filter(Boolean) || [];

        setCompanies(list);
      } catch (err) {
        console.error("CompanySelector error:", err);
      } finally {
        dispatch(hideLoader());
      }
    };

    fetchCompanies();
  }, [user?.userType, dispatch]);

const handleCompanySelect = async (company) => {
  try {
    dispatch(showLoader());

    //  Save ORIGINAL superAdmin before impersonation
    const originalAuth = JSON.parse(localStorage.getItem("auth"));
    localStorage.setItem(
      "superadmin_backup",
      JSON.stringify(originalAuth)
    );

    // Impersonate
    const res = await axiosInstance.post("/auth/impersonate", {
      companyId: company._id,
    });

    dispatch(
      setUser({
        user: res.data.user,
        token: res.data.token,
        branches: null,
        rolesByBranch: {},
      })
    );

    window.location.href = "/";
  } catch (err) {
    console.error("Impersonation failed:", err);
  } finally {
    dispatch(hideLoader());
  }
};


  if (user?.userType !== "superAdmin") return null;

  return (
    <OverlayContainer onClose={() => setIsOpen(false)}>
      <div className={`relative w-full ${className}`}>
        <button
          type="button"
          onClick={() => setIsOpen((p) => !p)}
          className="border border-border-color rounded-[10px] min-h-[40px] w-full bg-white flex justify-between items-center p-[14px]"
        >
          Select Company
          <FaAngleDown />
        </button>

        {isOpen && (
          <div className="absolute mt-2 w-full bg-white border rounded-lg p-2 z-50 flex flex-col gap-[10px] max-h-60 overflow-auto">
            {companies.length > 0 ? (
              companies.map((company) => (
                <div
                  key={company._id}
                  onClick={() => handleCompanySelect(company)}
                  className="px-4 py-2 rounded cursor-pointer hover:bg-gray-100"
                >
                  {company.name}
                </div>
              ))
            ) : (
              <div className="px-4 py-2 text-gray-500 text-sm">
                No companies available
              </div>
            )}
          </div>
        )}
      </div>
    </OverlayContainer>
  );
};

export default CompanySelector;
