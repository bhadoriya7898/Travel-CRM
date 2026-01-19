import React, { useEffect, useState } from "react";
import Button from "../../ui/Button";
import { CiSearch } from "react-icons/ci";
import TableLayout from "../../../layout/TableLayout";
import { RiEditLine } from "react-icons/ri";
import {
  AddMealPlan,
  EditMealPlan,
} from "./AdminSettingSubComponents/MealPlanComponents";
import axiosInstance from "../../../utils/axiosInstance";
import formatDate from "../../../utils/formateDate";
import BranchSelector from "../../ui/BranchSelector";
import usePagination from "../../../hooks/usePagination";
import { TablePagination } from "../../majorComponent/Pagination";
import AdminSettingHeader from "../AdminSettingHeader";

const MealPlan = () => {
  const [addMealPlan, setAddMealPlan] = useState(false);
  const [editMealPlan, setEditMealPlan] = useState(false);
  const [selectedMealPlan, setSelectedMealPlan] = useState({});
  const [mealPlanDetails, setMealPlanDetails] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [filteredBraches, setFilteredBraches] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const { currentPage, totalPages, currentData, goToPage } = usePagination(
    filteredBraches,
    10
  );

  const fetchMealPlanDetails = async () => {
    try {
      const res = await axiosInstance.get("admin-settings/meal-plan/get");
      console.log(res.data);
      setMealPlanDetails(res.data.mealPlans);
      setSelectedBranch(
        selectedBranch ? selectedBranch : res?.data?.mealPlans[0]?.branch
      );
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchMealPlanDetails();
  }, []);

  const filterByBranch = () => {
    let filtered = mealPlanDetails;

    // Filter by branch if selected
    if (selectedBranch?._id) {
      filtered = filtered.filter(
        ({ branch }) =>
          branch?._id?.toString() === selectedBranch._id?.toString()
      );
    }

    // Filter by search text (companyName or supplierName)
    if (searchQuery.trim()) {
      const lower = searchQuery.toLowerCase();
      filtered = filtered.filter((item) =>
        item.name?.toLowerCase().includes(lower)
      );
    }

    setFilteredBraches(filtered);
  };

  useEffect(() => {
    filterByBranch();
  }, [selectedBranch, mealPlanDetails, searchQuery]);

  // const filterByBranch = () => {

  //     const filterBraches = mealPlanDetails.filter(({ branch }) => branch?._id.toString() === selectedBranch?._id.toString())
  //     setFilteredBraches(filterBraches)
  // }

  // useEffect(() => {
  //     filterByBranch();
  // }, [selectedBranch, mealPlanDetails])

  const tbColumns = [
    { key: "name", label: "Name" },
    { key: "status", label: "Status" },
    { key: "addBy", label: "By" },
    { key: "date", label: "Date" },
    { key: "Edit", label: "Edit" },
  ];

  return (
    <>
      <div className="flex w-full flex-col  gap-[35px] rounded-[20px] border-1 border-border-color p-[10px] bg-white">
        <AdminSettingHeader
          title="Meal Plan"
          searchQuery={searchQuery}
          onSearchChange={(e) => setSearchQuery(e.target.value)}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
          onAddClick={() => setAddMealPlan(true)}
        />

        <div>
          <TableLayout columns={tbColumns}>
            {currentData?.map((row) => (
              <tr key={row.id} className="h-[30px]  rounded-lg ">
                {tbColumns.map((col) => (
                  <td
                    key={col.key}
                    className="text-sm text-text-primary align-top"
                  >
                    {/* Conditional rendering */}
                    {col.key === "status" ? (
                      <Button
                        className={`!py-[5px]  ${
                          row.status === "active"
                            ? "bg-primary text-white"
                            : "bg-primary/50 text-white"
                        }`}
                      >
                        {row.status}
                      </Button>
                    ) : col.key === "date" ? (
                      <span className="">{formatDate(row.createdAt)}</span>
                    ) : col.key === "Edit" ? (
                      <Button
                        className="bg-white"
                        onClick={() => {
                          setSelectedMealPlan(row);
                          setEditMealPlan(true);
                        }}
                      >
                        <RiEditLine />
                      </Button>
                    ) : (
                      row[col.key]
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </TableLayout>
        </div>
      </div>

      {addMealPlan && (
        <AddMealPlan
          fetchMealPlanDetails={fetchMealPlanDetails}
          onChange={() => setAddMealPlan(false)}
          branch={selectedBranch._id}
        />
      )}
      {editMealPlan && (
        <EditMealPlan
          fetchMealPlanDetails={fetchMealPlanDetails}
          onChange={() => setEditMealPlan(false)}
          branch={selectedBranch._id}
          data={selectedMealPlan}
        />
      )}
      <TablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        totalRecords={filteredBraches?.length}
      />
    </>
  );
};

export default MealPlan;
