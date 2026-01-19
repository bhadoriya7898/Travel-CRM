import { useEffect, useState } from "react";
import axiosInstance from "../../utils/axiosInstance.js";
import { FaAngleDown } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { hideLoader, showLoader } from "../../redux/features/loaderSlice.js";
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
      setBranches(res.data.branches);
      setSelectedBranch(selectedBranch ? selectedBranch : res.data.branches[0]);
    };

    try {
      dispatch(showLoader());
      if (user.userType == "admin") {
        fetchBranches();
      } else {
        setBranches([user?.branch]);
        setSelectedBranch(user.branch);
      }
    } catch (error) {
      console.log(error);
    } finally {
      dispatch(hideLoader());
    }
  }, []);

  return (
    <OverlayContainer onClose={() => setIsOpen(false)}>
      <div className={`relative w-full ${className}`}>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="border border-border-color rounded-[10px] min-h-[40px] !h-full w-full bg-white flex justify-between items-center p-[14px]"
        >
          {selectedBranch?.name || "Select..."} <FaAngleDown />
        </button>

        {isOpen && (
          <div className="absolute mt-2 w-full bg-white border border-gray-300 rounded-lg  p-2 z-50 flex flex-col gap-[10px] max-h-60 overflow-auto">
            {branches?.map((branch) => (
              <div
                key={branch._id}
                onClick={() => {
                  setSelectedBranch(branch);
                  setIsOpen(false);
                }}
                className={`px-4 py-2 rounded cursor-pointer ${
                  selectedBranch?._id === branch._id
                    ? "bg-primary text-white"
                    : "hover:bg-gray-100"
                }`}
              >
                {branch.name}
              </div>
            ))}
          </div>
        )}
      </div>
    </OverlayContainer>
  );
};

export default BranchSelector;
