import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { IoIosCheckbox } from "react-icons/io";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import axiosInstance from "../../../../utils/axiosInstance";
import Editor from "../../../majorComponent/Editor";
import Button from "../../../ui/Button";
import InputBox from "../../../ui/InputBox";

const SupplierCommunicationSection = ({ queryDetails }) => {
  const { user } = useSelector((state) => state.auth);

  const {
    register,
    control,
    handleSubmit,
    formState: { isSubmitting },
    reset,
  } = useForm();

  const [supplierDetails, setSupplierDetails] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState(queryDetails?.branch);
  const [filteredBranchSupplier, setFilteredBranchSupplier] = useState([]);

  // Helper kept outside of render with useMemo-like behavior
  function extractUniqueSuppliers(data) {
    const supplierSet = new Map();

    function addSupplier(supplier) {
      if (supplier && supplier._id) {
        supplierSet.set(supplier._id, supplier);
      }
    }

    if (Array.isArray(data?.accommodation)) {
      data.accommodation.forEach(
        (acc) => acc?.supplier && addSupplier(acc.supplier)
      );
    }

    ["activity", "transport", "flight", "insurance", "meal"].forEach((cat) => {
      if (Array.isArray(data?.[cat])) {
        data[cat].forEach(
          (item) => item?.supplier && addSupplier(item.supplier)
        );
      }
    });

    return Array.from(supplierSet.values());
  }

  // Populate suppliers when queryDetails change
  useEffect(() => {
    if (queryDetails?.postSalesSupplier) {
      const allSuppliers = extractUniqueSuppliers(
        queryDetails.postSalesSupplier
      );
      setSupplierDetails(allSuppliers);
      setSelectedBranch(queryDetails?.branch);
    }
  }, [queryDetails?.postSalesSupplier, queryDetails?.branch]);

  // Filter by branch
  useEffect(() => {
    if (!selectedBranch) {
      setFilteredBranchSupplier(supplierDetails);
      return;
    }
    const filtered = supplierDetails.filter(
      ({ branch }) =>
        branch?._id?.toString() === selectedBranch?._id?.toString()
    );
    setFilteredBranchSupplier(filtered);
  }, [selectedBranch, supplierDetails]);

  const onFormSubmit = async (data) => {
    const supplierIdsRaw = data?.supplierIds;
    const supplierIds = Array.isArray(supplierIdsRaw)
      ? supplierIdsRaw
      : supplierIdsRaw
      ? [supplierIdsRaw]
      : [];

    if (supplierIds.length === 0) {
      toast.warn("Please select at least one supplier");
      return;
    }

    const payload = {
      ...data,
      from: user?.email,
      _id: queryDetails?._id,
      supplierIds,
    };

    try {
      const res = await axiosInstance.post(`query/send/mail/supplier`, payload);
      toast.success(res.data.message);
      reset({ subject: "", cc: "", body: "", supplierIds: [] });
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  return (
    <div className="w-full flex flex-col gap-4 sm:gap-5">
      <h1 className="font-outfit font-bold text-lg sm:text-xl md:text-2xl">
        Supplier Communication
      </h1>

      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="flex flex-col md:flex-row gap-6 md:gap-8 w-full"
      >
        {/* Left: form */}
        <div className="flex-1 min-w-0 border border-dashed border-gray-300 rounded-2xl px-3 py-4 sm:px-4 sm:py-5 md:px-6 md:py-6 flex flex-col gap-4 bg-white">
          <InputBox
            id="subject"
            label="Subject"
            className="!w-full"
            register={register}
          />

          <InputBox
            id="cc"
            label="CC Email"
            className="!w-full"
            register={register}
          />
          <div>
            <Editor value="" title="Mail Body" id="body" control={control} />
          </div>

          <div className="flex justify-end">
            <Button
              loading={isSubmitting}
              type="submit"
              className="bg-primary text-white px-4 py-2 rounded-lg text-sm sm:text-base"
            >
              Send Mail To Selected Supplier
            </Button>
          </div>
        </div>

        {/* Right: suppliers list */}
        <div className="flex-1 min-w-0 border border-dashed border-gray-300 rounded-2xl px-3 py-4 sm:px-4 sm:py-5 md:px-6 md:py-6 flex flex-col gap-4 bg-white">
          <div className="flex items-center gap-2">
            <IoIosCheckbox className="text-primary" />
            <h2 className="font-semibold text-sm sm:text-base">
              Selected Supplier
            </h2>
          </div>

          <div className="flex flex-col gap-3 max-h-80 overflow-y-auto pr-1">
            {filteredBranchSupplier?.length === 0 ? (
              <p className="text-xs sm:text-sm text-gray-500">
                No suppliers available for this branch.
              </p>
            ) : (
              filteredBranchSupplier.map((supplier) => (
                <label
                  key={supplier?._id}
                  className="flex items-start gap-2 text-xs sm:text-sm"
                >
                  <input
                    className="mt-1 accent-primary"
                    type="checkbox"
                    value={supplier?._id}
                    {...register("supplierIds")}
                  />
                  <div className="flex flex-col">
                    <span className="font-medium">
                      {supplier?.firstName} {supplier?.lastName}
                    </span>
                    <span className="text-gray-600 break-all">
                      {supplier?.email}
                    </span>
                  </div>
                </label>
              ))
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

export default SupplierCommunicationSection;
