import { useForm } from "react-hook-form";
import Button from "../../../ui/Button";
import { IoMdCall } from "react-icons/io";
import { useEffect, useState } from "react";
import ModalContainer from "../../../ui/ModalContainer";
import Selector from "../../../ui/Selector";
import TextAreaBox from "../../../ui/TextAreaBox";
import InputBox from "../../../ui/InputBox";
import axiosInstance from "../../../../utils/axiosInstance";
import { toast } from "react-toastify";

const AddFollowUp = ({ onChange, queryDetails, refetchQueryDetails }) => {
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();
  const [users, setUsers] = useState([]);

  const onFormSubmit = async (data) => {
    const payload = {
      ...data,
      reminder: data.reminder === "yes",
      _id: queryDetails?._id,
    };
    console.log(payload);
    try {
      const res = await axiosInstance.post(`query/create/followup`, payload);
      toast.success(res.data.message);
      onChange();
      refetchQueryDetails();
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };
  useEffect(() => {
    const fetchUsersByQuery = async () => {
      try {
        const { data } = await axiosInstance.get(
          `/users/get/${queryDetails._id}`
        );
        if (!data.success) {
          toast.error("Failed to get users related to this query.");
          return;
        }
        setUsers(
          data.users.map(({ _id, firstName, lastName, role }) => ({
            label: `${firstName} ${lastName} (${role.name})`,
            value: _id,
          }))
        );
      } catch (error) {
        console.log(error);
      }
    };
    fetchUsersByQuery();
  }, [queryDetails._id]);

  return (
    <ModalContainer>
      <div className="flex flex-col gap-[20px] bg-white p-[20px] rounded-[20px]">
        <span className="flex flex-row justify-between items-center gap-[40px]">
          <h1 className="text-[24px] font-semibold  ">Add Followup/Task </h1>
          <Button onClick={() => onChange()}>X</Button>
        </span>

        <form
          onSubmit={handleSubmit(onFormSubmit)}
          className="flex flex-col gap-[25px]"
        >
          <Selector
            control={control}
            id={"type"}
            label="Type*"
            register={register}
            setValue={setValue}
            options={[
              { label: "Task", value: "task" },
              { label: "Call", value: "call" },
              { label: "Meeting", value: "meeting" },
            ]}
            className={" !max-w-full"}
            required
          />
          <TextAreaBox
            label="Description*"
            id="description"
            register={register}
            type="text"
            placeholder="description"
            className="w-full"
            bg="bg-white"
            required
          />

          <div className="flex flex-row justify-between w-full flex-wrap gap-[20px]">
            <InputBox
              label="Reminder Date"
              id="reminderDate"
              register={register}
              type="date"
              placeholder="DD-MM-YYYY"
              className=""
              bg="bg-white"
              required
            />
            <InputBox
              label="Reminder Time"
              id="time"
              register={register}
              type="time"
              placeholder="--"
              className=""
              bg="bg-white"
              required
            />
            <Selector
              control={control}
              id={"reminder"}
              label="Set Remainder*"
              register={register}
              setValue={setValue}
              options={[
                { label: "Yes", value: "yes" },
                { label: "No", value: "no" },
              ]}
              className={""}
              required
            />
          </div>

          <Selector
            control={control}
            id={"assignTo"}
            label="Assign to"
            register={register}
            setValue={setValue}
            options={users}
            className={" !max-w-full"}
            required
          />

          <div className="flex justify-end">
            <Button
              loading={isSubmitting}
              className="bg-primary text-white"
              type="submit"
            >
              {" "}
              + Save
            </Button>
          </div>
        </form>
      </div>
    </ModalContainer>
  );
};

const FollowUpSection = ({ queryDetails, refetchQueryDetails }) => {
  const [addFollowUp, setAddFollowUp] = useState();

  const handleConfirmFollowUp = async (followupId) => {
    try {
      const payload = {
        followupId,
        _id: queryDetails?._id,
      };
      const res = await axiosInstance.post(`query/confirm/followup`, payload);
      toast.success(res.data.message);
      refetchQueryDetails();
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  return (
    <div className="w-full flex flex-col gap-[20px]">
      <div className="flex flex-row items-center justify-between w-full flex-wrap">
        <h1 className="font-outfit font-bold text-[20px]">Followup’s/Task</h1>
        <Button
          onClick={() => setAddFollowUp(true)}
          className="bg-primary text-white"
        >
          Add Task
        </Button>
      </div>

      <div className="flex flex-col gap-[10px] ">
        {queryDetails?.followups?.length > 0 ? (
          queryDetails?.followups?.map((followup) => (
            <div className="bg-secondery p-[15px] rounded-[15px] flex flex-row justify-between flex-wrap gap-[20px] items-center">
              <div className="flex flex-row gap-[10px] items-center">
                <div className="bg-text-secondary p-[6px] w-[37px] aspect-square rounded-full flex items-center justify-center">
                  <IoMdCall />
                </div>
                <div>
                  <h1>
                    {followup?.user?.firstName} {followup?.user?.lastName}
                  </h1>
                </div>
              </div>

              <div>
                <h1 className={`${followup?.confirmed ? "line-through" : ""}`}>
                  {followup?.description}
                </h1>
              </div>

              <div>
                <h1>
                  Due on: {followup?.reminderDate} - {followup?.time}
                </h1>
              </div>

              <div>
                <input
                  onChange={() => handleConfirmFollowUp(followup?._id)}
                  type="checkbox"
                  checked={followup?.confirmed}
                  disabled={followup?.confirmed}
                />
              </div>
            </div>
          ))
        ) : (
          <h3 className="text-text-secondary text-center">No Record Found</h3>
        )}
      </div>

      {addFollowUp && (
        <AddFollowUp
          onChange={() => setAddFollowUp(false)}
          queryDetails={queryDetails}
          refetchQueryDetails={refetchQueryDetails}
        />
      )}
    </div>
  );
};

export default FollowUpSection;
