import { useForm } from "react-hook-form";
import Button from "../../../ui/Button";
import InputBox from "../../../ui/InputBox";
import ModalContainer from "../../../ui/ModalContainer";
import SelectorBox from "../../../ui/SelectorBox";
import FileDropper from "../../../ui/FilesDropper";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axiosInstance from "../../../../utils/axiosInstance";
import { toast } from "react-toastify";

const UpdateWeatherSetting = ({ onChange, defaultData, branch }) => {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { isSubmitting },
  } = useForm();

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
      };
      const res = await axiosInstance.put(
        "admin-settings/weather-setting/update",
        payload
      );
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    if (defaultData) {
      reset(defaultData);
    }
  }, []);

  return (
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
        loading={isSubmitting}
        type="submit"
        className="bg-primary text-center text-white w-full  justify-center"
      >
        Update
      </Button>
    </form>
  );
};

export { UpdateWeatherSetting };
