import { useEffect, useState } from "react";
import Editor from "../../components/majorComponent/Editor";
import BranchSelector from "../../components/ui/BranchSelector";
import Button from "../../components/ui/Button";
import InputBox from "../../components/ui/InputBox";
import { useForm } from "react-hook-form";
import axiosInstance from "../../utils/axiosInstance";
import { toast } from "react-toastify";

const DefaultSetting = () => {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm();
  const [packageDefaultSettingsDetails, setDefaultSettingsDetails] = useState();
  const [selectedBranch, setSelectedBranch] = useState();
  const [filterDetailsByBranch, setFilterDetailsByBranch] = useState();

  const fetchDefaultSettingDetails = async () => {
    try {
      const res = await axiosInstance.get("/default-settings/get");
      setDefaultSettingsDetails(res.data.defaultSettings);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchDefaultSettingDetails();
  }, []);

  useEffect(() => {
    const filterByBranch = () => {
      if (!Array.isArray(packageDefaultSettingsDetails) || !selectedBranch) {
        setFilterDetailsByBranch(null);
        return;
      }

      const filterBraches = packageDefaultSettingsDetails.filter(
        ({ branch }) =>
          branch?._id.toString() === selectedBranch?._id.toString()
      );

      setFilterDetailsByBranch(
        filterBraches.length > 0 ? filterBraches[0] : null
      );
    };
    filterByBranch();
  }, [selectedBranch, packageDefaultSettingsDetails]);

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        image: Array.from(data?.image)[0],
        branch: selectedBranch?._id,
      };
      delete payload.itineraryLogo;
      const res = await axiosInstance.put("/default-settings/update", payload, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success(res.data.message);
      fetchDefaultSettingDetails();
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
      reset({
        ...filterDetailsByBranch,
        branch: filterDetailsByBranch?.branch?._id,
      });
    }
  }, [filterDetailsByBranch, reset]);
  return (
    <>
      <div className="flex w-full flex-col  gap-[35px] rounded-[20px] border-border-color p-[10px]">
        <div className="flex flex-row justify-between w-full">
          <h1 className="font-outfit font-semibold text-[24px] text-text-primary">
            Default Settings
          </h1>
          <BranchSelector
            className="!w-[200px]"
            setSelectedBranch={setSelectedBranch}
            selectedBranch={selectedBranch}
          />
        </div>

        <form
          onSubmit={handleSubmit(onFormSubmit)}
          className="flex flex-col gap-[70px] p-[20px]"
        >
          <div className="flex items-center gap-2">
            <InputBox
              type="file"
              id={"image"}
              label={" Invoice / Itinerary logo "}
              register={register}
              multiple={false}
            />
            {filterDetailsByBranch?.itineraryLogo && (
              <img
                src={filterDetailsByBranch?.itineraryLogo}
                alt="logo"
                className="w-12 h-full aspect-square"
              />
            )}
          </div>
          <Editor
            control={control}
            id={"invoiceTermsConditions"}
            title={"Invoice terms and conditions"}
          />
          <Editor
            control={control}
            id={"packageTermsConditions"}
            title={"Package terms and conditions"}
          />
          <Editor
            control={control}
            id={"bankInformation"}
            title={"Bank information"}
          />
          <InputBox
            className={"!w-full"}
            type="text"
            id={"url"}
            label={"Google sheet URL for leads fetching "}
            register={register}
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

export default DefaultSetting;
