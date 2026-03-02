import { useState } from "react";
import { useFormContext } from "react-hook-form";
import Selector from "../../../ui/Selector";
import InputBox from "../../../ui/InputBox";
import Editor from "../../../majorComponent/Editor";
import Button from "../../../ui/Button";

const TourPackageForm = ({ onSave, day = 1, destinations }) => {
  const {
    register,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useFormContext();

  return (
    <div className="flex flex-col gap-5 w-full min-w-0">
      <h1 className="font-outfit font-medium text-xl sm:text-2xl lg:text-3xl">
        Tour Package in <span className="text-primary">Day {day}</span>
      </h1>
      <div className="w-full flex flex-col gap-4 min-w-0">
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
          <InputBox
            id={"tourpackage.name"}
            label={" Name"}
            register={register}
            type="text"
            placeholder="Day At Leisure"
            className="w-full"
            required
          />
          <Selector
            control={control}
            id={"tourpackage.destination"}
            label="Destination*"
            register={register}
            setValue={setValue}
            options={destinations}
            className="w-full"
            required
          />
        </div>
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 bg-secondery p-4 rounded-2xl min-w-0">
          <InputBox
            id={"tourpackage.date"}
            label={"Date*"}
            register={register}
            type="date"
            placeholder="DD-MM_YYYY"
            className="w-full"
            bg={"!bg-secondery"}
            required
          />
          <InputBox
            id={"tourpackage.start"}
            label={"Start Time*"}
            register={register}
            type="time"
            placeholder="--"
            className="w-full"
            bg={"!bg-secondery"}
            required
          />
          <InputBox
            id={"tourpackage.end"}
            label={"End Time*"}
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
            id={"tourpackage.description"}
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

export default TourPackageForm;
