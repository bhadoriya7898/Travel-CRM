import { useState } from "react";
import { useFormContext } from "react-hook-form";
import Selector from "../../../ui/Selector";
import InputBox from "../../../ui/InputBox";
import Editor from "../../../majorComponent/Editor";
import Button from "../../../ui/Button";

const LeisureForm = ({ onSave, day = 1 }) => {
  const {
    register,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useFormContext();

  return (
    <div className="flex flex-col gap-[30px] flex-wrap">
      <h1 className="font-outfit font-medium text-[28px]">
        Leisure in <span className="text-primary">Day {day}</span>
      </h1>
      <div className="w-full flex flex-col gap-[20px]">
        <div className="w-full flex flex-row gap-[20px]  justify-between ">
          <InputBox
            id={"leisure.name"}
            label={" Name"}
            register={register}
            type="text"
            placeholder="Day At Leisure"
            className={"!w-full"}
            required
          />
          <Selector
            control={control}
            id="leisure.destination"
            label="Destination*"
            register={register}
            setValue={setValue}
            options={[
              { label: "Indore", value: "Indore" },
              { label: "Ujjain", value: "Ujjain" },
            ]}
            className={" !w-full"}
            required
          />
        </div>

        <div className="w-full flex flex-col  gap-[20px]   py-[20px] pb-[40px]  rounded-[20px] ">
          <Editor
            control={control}
            id={"leisure.description"}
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

export default LeisureForm;
