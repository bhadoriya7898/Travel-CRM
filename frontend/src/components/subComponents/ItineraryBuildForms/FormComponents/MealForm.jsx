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
    <div className="flex flex-col gap-5 w-full min-w-0">
      <div className="flex flex-col gap-4 min-w-0">
        <h1 className="font-outfit font-medium text-lg sm:text-xl text-text-primary">
          Suggested Meal in <span className="text-primary">Indore</span>
        </h1>

        <div className="flex flex-col max-h-[60vh] overflow-y-auto gap-4 min-w-0">
          {suggestionsData?.map((data, index) => (
            <div key={index} className="bg-secondery p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between relative w-full min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full min-w-0">
                <img
                  src={data?.image}
                  alt="img"
                  className="w-full sm:w-32 h-40 sm:h-32 object-cover border rounded-lg flex-shrink-0"
                />
                <div className="flex flex-col gap-1 min-w-0">
                  <h1 className="text-sm sm:text-base font-semibold truncate">{data?.name} </h1>
                  <h3 className="text-xs sm:text-sm text-gray-600 truncate">{data?.category}</h3>
                </div>
              </div>
              <div className="w-full sm:w-auto flex sm:justify-end">
                <Button
                  onClick={() => setSelectedSuggestion(data)}
                  className="w-full sm:w-auto bg-primary text-white justify-center text-sm px-3 py-2"
                >
                  +
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 min-w-0">
        <h1 className="font-outfit font-medium text-xl sm:text-2xl lg:text-3xl">
          Meal in <span className="text-primary">Day {day}</span>
        </h1>
      </div>
      <div className="w-full flex flex-col gap-4 min-w-0">
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 min-w-0">
          <InputBox
            id={"meal.name"}
            label={" Name*"}
            register={register}
            type="text"
            placeholder="--"
            className="w-full"
            required
          />
          <Selector
            control={control}
            id={"meal.destination"}
            label="Destination*"
            register={register}
            setValue={setValue}
            options={destinations}
            className="w-full"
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
            className="w-full"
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
            className="w-full"
            required
          />
        </div>
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 bg-secondery p-4 rounded-2xl min-w-0">
          <InputBox
            id={"meal.date"}
            label={"Date*"}
            register={register}
            type="date"
            placeholder="DD-MM-YYYY"
            className="w-full"
            bg={"!bg-secondery"}
            required
          />
          <InputBox
            id={"meal.start"}
            label={"Start*"}
            register={register}
            type="time"
            placeholder="--"
            className="w-full"
            bg={"!bg-secondery"}
            required
          />
          <InputBox
            id={"meal.end"}
            label={"End*"}
            register={register}
            type="time"
            placeholder="--"
            className="w-full"
            bg={"!bg-secondery"}
            required
          />
        </div>

        <div className="w-full flex flex-col gap-4 py-4 rounded-2xl min-w-0">
          <Editor
            control={control}
            id={"meal.description"}
            title={"Description"}
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-end gap-3 min-w-0">
          <Button
            onClick={onSave}
            className="bg-transparent border-primary border-1 text-primary w-full sm:w-auto justify-center"
          >
            {" "}
            Next
          </Button>
          <Button
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-white w-full sm:w-auto justify-center"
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
