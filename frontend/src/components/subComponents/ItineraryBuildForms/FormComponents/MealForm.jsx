import { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import Selector from "../../../ui/Selector";
import InputBox from "../../../ui/InputBox";
import Editor from "../../../majorComponent/Editor";
import Button from "../../../ui/Button";
import axiosInstance from "../../../../utils/axiosInstance";

const MealForm = ({ onSave, day = 1, destinations, branch, suppliers }) => {
  const {
    register,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useFormContext();

  const [selectedSuggestion, setSelectedSuggestion] = useState({});
  const [suggestionsData, setSuggestionsData] = useState([]);
  const [suppliersData, setSuppliersData] = useState([]);

  const getSuggestions = async () => {
    try {
      const res = await axiosInstance.get(
        `admin-settings/meal-plan/get/${branch}`
      );
      console.log(res.data);
      setSuggestionsData(res?.data?.mealPlans);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    const supp = suppliers?.map((item) => ({
      label: `${item?.firstName} ${item?.lastName}`,
      value: item?._id,
    }));
    setSuppliersData(supp);
  }, [suppliers]);

  useEffect(() => {
    getSuggestions();
  }, []);

  useEffect(() => {
    if (selectedSuggestion?.name) {
      console.log(selectedSuggestion);
      setValue("meal.name", selectedSuggestion.name || "");
    }
  }, [selectedSuggestion, setValue]);

  return (
    <div className="flex flex-col gap-[30px] flex-wrap">
      <div className="flex flex-col gap-[20px]">
        <h1 className="font-outfit font-medium text-[20px] text-text-primary">
          Suggested Meal in <span className="text-primary">Indore</span>
        </h1>

        <div className="flex flex-col max-h-[200px] overflow-scroll gap-[20px]">
          {suggestionsData?.map((data) => (
            <div className="bg-secondery p-[20px] rounded-[20px] h-[166px]  min-h-[166px] flex flex-row gap-[10px] items-center justify-between flex-wrap ">
              <div className="flex flex-row items-center h-full gap-[10px]">
                <img
                  src={data?.image}
                  alt="img"
                  className="h-full border-1 rounded-[10px] aspect-square"
                />
                <div className="flex flex-col">
                  <h1>{data?.name} </h1>
                  <h3>{data?.category}</h3>
                </div>
              </div>
              <div>
                <Button
                  onClick={() => setSelectedSuggestion(data)}
                  className="bg-primary text-white"
                >
                  +
                </Button>
              </div>
            </div>
          ))}
          {/* Card */}
        </div>
      </div>

      <h1 className="font-outfit font-medium text-[28px]">
        Meal in <span className="text-primary">Day {day}</span>
      </h1>
      <div className="w-full flex flex-col gap-[20px]">
        <div className="w-full flex flex-row gap-[20px]  justify-between flex-wrap md:flex-nowrap">
          <InputBox
            id={"meal.name"}
            label={" Name*"}
            register={register}
            type="text"
            placeholder="--"
            className={"!w-full"}
            required
          />
          <Selector
            control={control}
            id={"meal.destination"}
            label="Destination*"
            register={register}
            setValue={setValue}
            options={destinations}
            className={" !w-full"}
            required
          />
          <Selector
            control={control}
            id={"insurance.supplier"}
            label="Suppliers*"
            register={register}
            setValue={setValue}
            options={suppliersData}
            // defaultValue={selectedSuggestion}
            className={" !max-w-full"}
            required
          />
          <Selector
            control={control}
            id={"meal.mealType"}
            label="Meal Type*"
            register={register}
            setValue={setValue}
            options={[
              { label: "Food", value: "Food" },
              { label: "Dinner", value: "Dinner" },
            ]}
            className={"!w-full  "}
            required
          />
        </div>
        <div className="w-full flex flex-row justify-between gap-[20px] bg-secondery px-[10px] py-[15px] rounded-[20px] flex-wrap md:flex-nowrap">
          <InputBox
            id={"meal.date"}
            label={"Date*"}
            register={register}
            type="date"
            placeholder="DD-MM-YYYY"
            className={"!w-full  "}
            bg={"!bg-secondery"}
            required
          />
          <InputBox
            id={"meal.start"}
            label={"Start*"}
            register={register}
            type="time"
            placeholder="--"
            className={"!w-full"}
            bg={"!bg-secondery"}
            required
          />
          <InputBox
            id={"meal.end"}
            label={"End*"}
            register={register}
            type="time"
            placeholder="--"
            className={"!w-full"}
            bg={"!bg-secondery"}
            required
          />
        </div>

        <div className="w-full flex flex-col  gap-[20px]   px-[10px] py-[20px] pb-[40px]  rounded-[20px] ">
          <Editor
            control={control}
            id={"meal.description"}
            title={"Description"}
          />
        </div>

        <div className="flex justify-between flex-wrap md:flex-nowrap">
          <Button
            onClick={onSave}
            className="bg-transparent border-primary border-1 text-primary !w-fit "
          >
            {" "}
            Next
          </Button>
          <Button
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-white !w-fit"
          >
            {" "}
            Submit
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MealForm;
