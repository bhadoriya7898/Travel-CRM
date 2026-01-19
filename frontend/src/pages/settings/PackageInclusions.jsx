import { useEffect, useState } from "react";
import Editor from "../../components/majorComponent/Editor";
import BranchSelector from "../../components/ui/BranchSelector";
import Button from "../../components/ui/Button";
import InputBox from "../../components/ui/InputBox";
import { useForm } from "react-hook-form";
import axiosInstance from "../../utils/axiosInstance";
import { toast } from "react-toastify";

const PackageInclusions = () => {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm();

  const [packageInclusionsDetails, setPackageInclusionsDetails] = useState();
  const [selectedBranch, setSelectedBranch] = useState();
  const [filterDetailsByBranch, setFilterDetailsByBranch] = useState();

  const fetchInclusionDetails = async () => {
    try {
      const res = await axiosInstance.get("/inclusion-exclusion/get");
      console.log(res.data.inclusionExclusions);
      setPackageInclusionsDetails(res.data.inclusionExclusions);
    } catch (error) {
      console.error(error);
    }
  };

  const filterByBranch = () => {
    if (!Array.isArray(packageInclusionsDetails) || !selectedBranch) {
      setFilterDetailsByBranch(null); // or fallback value
      return;
    }

    const filterBraches = packageInclusionsDetails.filter(
      ({ branch }) => branch?._id.toString() === selectedBranch?._id.toString()
    );

    setFilterDetailsByBranch(
      filterBraches.length > 0 ? filterBraches[0] : null
    );
  };

  useEffect(() => {
    fetchInclusionDetails();
  }, []);

  useEffect(() => {
    filterByBranch();
  }, [selectedBranch, packageInclusionsDetails]);

  const onFormSubmit = async (data) => {
    try {
      console.log(data);
      const payload = {
        ...data,
        branch: selectedBranch?._id,
      };
      console.log(payload);
      const res = await axiosInstance.put(
        "/inclusion-exclusion/update",
        payload
      );
      toast.success(res.data.message);
      fetchInclusionDetails();
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    if (filterDetailsByBranch) {
      console.log(filterDetailsByBranch);
      reset({
        ...filterDetailsByBranch,
        branch: filterDetailsByBranch?.branch?._id,
      });
    }
  }, [filterDetailsByBranch]);

  return (
    <>
      <div className="flex w-full flex-col  gap-[35px] rounded-[20px] border-border-color p-[10px]">
        <div className="flex flex-row justify-between w-full flex-wrap">
          <h1 className="font-outfit font-semibold text-[24px] text-text-primary">
            Package Inclusions/Exclusion Setting
          </h1>
          <BranchSelector
            className="!w-[200px]"
            setSelectedBranch={setSelectedBranch}
            selectedBranch={selectedBranch}
            filterByBranch={filterByBranch}
          />
        </div>

        <form
          onSubmit={handleSubmit(onFormSubmit)}
          className="flex flex-col gap-[70px] p-[20px]"
        >
          <InputBox
            type="text"
            id={"inclusionTitle"}
            label={" Inclusions Title "}
            placeholder="Inclusions Title"
            register={register}
          />
          <Editor
            control={control}
            id={"inclusionDescription"}
            title={"Inclusions"}
          />

          <InputBox
            type="text"
            id={"importantTipsTitle"}
            label={" Important Tips  Title "}
            placeholder="Important Tips Title"
            register={register}
          />
          <Editor
            control={control}
            id={"importantTipsDescription"}
            title={"Important Tips Description"}
          />

          <InputBox
            type="text"
            id={"exclusionTitle"}
            label={" Exclusions Title "}
            placeholder="Exclusions Title"
            register={register}
          />
          <Editor
            control={control}
            id={"exlusionDescription"}
            title={"Exclusions"}
          />

          <InputBox
            type="text"
            id={"travellingDocumentsTitle"}
            label={" List of documents for traveling Title "}
            placeholder="List of documents for traveling Title"
            register={register}
            className={"!w-full"}
          />
          <Editor
            control={control}
            id={"travellingDocumentsDescription"}
            title={"List of documents for traveling"}
          />

          <span className="flex justify-end pt-[0px]">
            <Button
              loading={isSubmitting}
              type="submit"
              className="bg-primary text-white !w-fit"
            >
              Save Settings
            </Button>
          </span>
        </form>
      </div>
    </>
  );
};

export default PackageInclusions;
