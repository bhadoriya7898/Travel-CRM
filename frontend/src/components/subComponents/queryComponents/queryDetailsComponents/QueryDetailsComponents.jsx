import { useForm } from "react-hook-form";
import Button from "../../../ui/Button";
import TextAreaBox from "../../../ui/TextAreaBox";
import formatDate, {
  getTimeFromTimestamp,
} from "../../../../utils/formateDate";
import { useState } from "react";
import axiosInstance from "../../../../utils/axiosInstance";
import { toast } from "react-toastify";
import { LuPin } from "react-icons/lu";

const QueryDetailsSection = ({ queryDetails, refetchQueryDetails }) => {
  const [addNote, setAddNote] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm();

  console.log("AssignTo Data:", queryDetails?.assignTo);

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        _id: queryDetails?._id,
        ...data,
      };
      console.log(payload);
      const res = await axiosInstance.post("query/create/note", payload);
      toast.success(res.data.message);
      reset();
      refetchQueryDetails();
      setAddNote(false);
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
      {/* Client Details Div */}
      <div className="bg-secondery flex rounded-[15px]  p-[10px] gap-[40px] flex-col">
        <h1 className="font-outfit font-bold text-[20px]">
          Client Information
        </h1>
        <div className="flex flex-row flex-wrap justify-between">
          <div className="flex flex-col">
            <h1 className="font-inter font-normal text-[15px] text-text-secondary">
              Client Name
            </h1>
            <h1 className="font-inter font-normal text-[15px] text-text-primary">
              {queryDetails?.firstName} {queryDetails?.lastName}
            </h1>
          </div>
          <div className="flex flex-col">
            <h1 className="font-inter font-normal text-[15px] text-text-secondary">
              Mobile
            </h1>
            <h1 className="font-inter font-normal text-[15px] text-text-primary">
              {queryDetails?.mobile}
            </h1>
          </div>{" "}
          <div className="flex flex-col">
            <h1 className="font-inter font-normal text-[15px] text-text-secondary">
              Email
            </h1>
            <h1 className="font-inter font-normal text-[15px] text-text-primary">
              {queryDetails?.email}
            </h1>
          </div>
        </div>
      </div>

      {/* Query Information Div */}
      <div className="bg-secondery flex rounded-[15px]  p-[10px] gap-[40px] flex-col">
        <h1 className="font-outfit font-bold text-[20px]">Query Information</h1>

        <div className="flex flex-row flex-wrap justify-between gap-[75px]">
          <div className="flex flex-col">
            <h1 className="font-inter font-normal text-[15px] text-text-secondary">
              Destination
            </h1>
            <h1 className="font-inter font-normal text-[15px] text-text-primary">
              {queryDetails?.destination}
            </h1>
          </div>
          <div className="flex flex-col">
            <h1 className="font-inter font-normal text-[15px] text-text-secondary">
              From Date
            </h1>
            <h1 className="font-inter font-normal text-[15px] text-text-primary">
              {formatDate(queryDetails?.fromDate)}
            </h1>
          </div>
          <div className="flex flex-col">
            <h1 className="font-inter font-normal text-[15px] text-text-secondary">
              To Date
            </h1>
            <h1 className="font-inter font-normal text-[15px] text-text-primary">
              {formatDate(queryDetails?.toDate)}
            </h1>
          </div>
          <div className="flex flex-col">
            <h1 className="font-inter font-normal text-[15px] text-text-secondary">
              Travel Month
            </h1>
            <h1 className="font-inter font-normal text-[15px] text-text-primary">
              {queryDetails?.fromDate
                ? new Date(queryDetails.fromDate).toLocaleString("default", {
                  month: "long",
                })
                : "-"}
            </h1>
          </div>

        </div>

        <div className="flex flex-row flex-wrap justify-between">
          <div className="flex flex-col">
            <h1 className="font-inter font-normal text-[15px] text-text-secondary ">
              Lead Source
            </h1>
            <h1 className="font-inter font-normal text-[15px] text-text-primary capitalize">
              {queryDetails?.leadSource?.name || "-"}
            </h1>
          </div>
          <div className="flex flex-col">
            <h1 className="font-inter font-normal text-[15px] text-text-secondary">
              Services
            </h1>
            <h1 className="font-inter font-normal text-[15px] text-text-primary capitalize">
              {queryDetails?.service}
            </h1>
          </div>
          <div className="flex flex-col">
            <h1 className="font-inter font-normal text-[15px] text-text-secondary">
              Pax
            </h1>
            <h1 className="font-inter font-normal text-[15px] text-text-primary">
              {queryDetails?.adult || 0} Adult, {queryDetails?.child || 0}{" "}
              Child, {queryDetails?.infant || 0} Infant
            </h1>
          </div>
          <div className="flex flex-col">
            <h1 className="font-inter font-normal text-[15px] text-text-secondary">
              Assign To
            </h1>
            <h1 className="font-inter font-normal text-[15px] text-text-primary">
              {queryDetails?.assignTo?.length > 0
                ? queryDetails.assignTo
                  .map(user => `${user.firstName} ${user.lastName}`)
                  .join(", ")
                : "-"}

            </h1>
          </div>

        </div>
      </div>

      {/* Notes Div */}

      <div className=" flex rounded-[15px]  p-[10px] gap-[20px] flex-col">
        <div className="flex flex-row flex-wrap justify-between">
          <h1 className="font-outfit font-bold text-[20px]">Notes</h1>
          <Button
            onClick={() => setAddNote((prev) => !prev)}
            className="bg-primary text-white"
          >
            + Add Notes
          </Button>
        </div>

        {addNote && (
          <form
            onSubmit={handleSubmit(onFormSubmit)}
            className=" flex flex-col gap-[10px]"
          >
            <TextAreaBox
              id={"note"}
              label={"Add Note"}
              register={register}
              placeholder="Notes...."
              required
            />

            <span className="flex justify-end">
              <Button
                loading={isSubmitting}
                type="submit"
                className="bg-primary text-white "
              >
                + Save Notes
              </Button>
            </span>
          </form>
        )}

        <div className="flex flex-col gap-[10px] max-h-[200px] overflow-y-auto">
          {queryDetails?.notes
            ?.slice()
            ?.reverse()
            .map((note) => (
              <div
                className="flex flex-row flex-wrap p-[10px] border-1 border-border-color rounded-[10px] gap-[10px] w-full bg-amber-100"
                key={note?._id}
              >
                <span>
                  <LuPin size={20} />
                </span>
                <span className="flex flex-col flex-wrap gap-[5px]">
                  <h1>{note?.text}</h1>
                  <span className="inline-flex">
                    {formatDate(note?.date)} {getTimeFromTimestamp(note?.date)}{" "}
                    by {note?.user?.firstName} {note?.user?.lastName}
                  </span>
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default QueryDetailsSection;
