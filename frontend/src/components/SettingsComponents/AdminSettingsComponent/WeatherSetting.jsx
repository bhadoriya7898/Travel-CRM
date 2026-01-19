import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import axiosInstance from "../../../utils/axiosInstance";
import BranchSelector from "../../ui/BranchSelector";
import Button from "../../ui/Button";
import InputBox from "../../ui/InputBox";
import BackButton from "../../ui/BackButton";

const WeatherSetting = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm();

  const [weatherSettingDetails, setWeatherSettingDetails] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [filterDetailsByBranch, setFilterDetailsByBranch] = useState(null);

  const fetchWeatherSettings = async () => {
    try {
      const res = await axiosInstance.get("admin-settings/weather-setting/get");
      console.log(res.data.weatherSettings);
      setWeatherSettingDetails(res.data.weatherSettings);
      setSelectedBranch(
        selectedBranch ? selectedBranch : res.data?.weatherSettings[0].branch
      );
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  const filterByBranch = () => {
    if (!Array.isArray(weatherSettingDetails) || !selectedBranch) {
      setFilterDetailsByBranch(null); // or fallback value
      return;
    }

    const filterBraches = weatherSettingDetails.filter(
      ({ branch }) => branch?._id.toString() === selectedBranch?._id.toString()
    );

    setFilterDetailsByBranch(
      filterBraches.length > 0 ? filterBraches[0] : null
    );
  };

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
      };
      const res = await axiosInstance.put(
        "admin-settings/weather-setting/update",
        payload
      );
      toast.success(res.data.message);
      console.log(data);
      reset(res?.data?.data);
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    fetchWeatherSettings();
  }, []);

  useEffect(() => {
    filterByBranch();
  }, [selectedBranch]);

  useEffect(() => {
    if (filterDetailsByBranch) {
      reset(filterDetailsByBranch);
    }
  }, [filterDetailsByBranch, selectedBranch]);

  return (
    <div className="flex w-full flex-col  gap-[35px] rounded-[20px] border-1 border-border-color p-[10px] bg-white">
      <div className="flex flex-row justify-between w-full flex-wrap">
        <div className="flex items-center gap-4">
          <BackButton />
          <h1 className="text-text-primary font-medium font-outfit text-[32px]">
            Weather Setting
          </h1>
        </div>

        <span className="flex flex-row gap-[20px]">
          <BranchSelector
            className="!w-[200px]"
            setSelectedBranch={setSelectedBranch}
            selectedBranch={selectedBranch}
            filterByBranch={"fetchPackageTheme"}
          />
        </span>
      </div>
      <div className="flex items-center justify-center">
        <form
          onSubmit={handleSubmit(onFormSubmit)}
          className="w-[561px]  bg-white  rounded-[40px] p-[20px] flex flex-col gap-[59px]"
        >
          <div className="flex flex-row justify-between items-center">
            <h1 className="font-outfit font-bold text-[32px] text-text-primary">
              Update Weather Setting
            </h1>
          </div>

          <div className="flex flex-col gap-[22px] w-full">
            <InputBox
              label="City (Block1)*"
              id="city1"
              register={register}
              type="text"
              placeholder="Indore"
              className="w-full"
              bg="bg-white"
              required
            />
            <InputBox
              label="City (Block2)*"
              id="city2"
              register={register}
              type="text"
              placeholder="Ujjain"
              className="w-full"
              bg="bg-white"
              required
            />
            <InputBox
              label="City (Block3)*"
              id="city3"
              register={register}
              type="text"
              placeholder="Mandsaur"
              className="w-full"
              bg="bg-white"
              required
            />
            <InputBox
              label="City (Block4)*"
              id="city4"
              register={register}
              type="text"
              placeholder="Dewas"
              className="w-full"
              bg="bg-white"
              required
            />
          </div>

          <Button
            type="submit"
            loading={isSubmitting}
            className="bg-primary text-center text-white w-full  justify-center"
          >
            Update
          </Button>
        </form>
      </div>
    </div>
  );
};

export default WeatherSetting;
