import { useForm } from "react-hook-form";
import Button from "../../../ui/Button";
import TextAreaBox from "../../../ui/TextAreaBox";
import ModalContainer from "../../../ui/ModalContainer";
import { useSelector } from "react-redux";
import { useState } from "react";
import InputBox from "../../../ui/InputBox";
import Editor from "../../../majorComponent/Editor";
import DashLine from "../../../minorComponent/DashLine";
import FileDropper from "../../../ui/FilesDropper";
import axiosInstance from "../../../../utils/axiosInstance";
import { toast } from "react-toastify";
import { TbInfoCircleFilled } from "react-icons/tb";
import TableLayout from "../../../../layout/TableLayout";
import { FaArrowAltCircleLeft } from "react-icons/fa";
import formatDate from "../../../../utils/formateDate";

const ComposeMail = ({ onChange, queryDetails, refetchQueryDetails }) => {
  const { user } = useSelector((state) => state.auth);
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();

  const onFormSubmit = async (data) => {
    const formData = new FormData();
    formData.append("cc", data?.cc);
    formData.append("subject", data?.subject);
    formData.append("body", data?.body);
    formData.append("from", user?.email);
    formData.append("to", queryDetails?.email);
    formData.append("_id", queryDetails?._id);

    data.attachments.forEach((file) => {
      formData.append("attachments", file);
    });

    try {
      const res = await axiosInstance.post(
        `query/send/mail/client`,
        formData,

        { headers: { "Content-Type": "multipart/form-data" } }
      );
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

  return (
    <ModalContainer>
      <div className="flex flex-col gap-[20px] bg-white p-[20px] rounded-[20px] min-w-0">
        <span className="flex flex-row justify-between items-center min-w-0">
          <h1 className="text-[24px] font-semibold">Compose Email</h1>
          <Button onClick={() => onChange()}>X</Button>
        </span>

        <form
          onSubmit={handleSubmit(onFormSubmit)}
          className="flex flex-col gap-[25px] min-w-0"
        >
          <h1>From : {user?.email}</h1>

          <DashLine />
          <div className="flex flex-row gap-[12px] items-center cursor-pointer min-w-0">
            <span className="h-[42px] w-[42px] bg-primary rounded-full flex items-center justify-center text-secondery min-w-0">
              {user.firstName[0]}
            </span>
            <span className="lg:flex flex-col min-w-0">
              <h1 className="font-bold text-text-primary text-[16px]">{`${user?.firstName} ${user?.lastName}`}</h1>
              <span className="text-[16px]">
                <p>
                  Email:<span className="text-primary">{user?.email}</span>
                </p>
              </span>
            </span>
          </div>
          <DashLine />

          <InputBox
            id={"cc"}
            label={"CC*"}
            register={register}
            type="email"
            placeholder=""
            multiple
            className={"!w-full"}
            bg={"!bg-white"}
            required
          />
          <InputBox
            id={"subject"}
            label={"Subject*"}
            register={register}
            type="text"
            placeholder=""
            multiple
            className={"!w-full"}
            bg={"!bg-white"}
            required
          />

          <Editor control={control} id={"body"} title={"Mail Body"} />

          <FileDropper
            setValue={setValue}
            title="Upload Attachment"
            subtitle="Upload multiple files: Excel, PDF, Images, etc."
            register={register}
            name="attachments"
            multiple
          />
          <div className="flex justify-end min-w-0">
            <Button
              loading={isSubmitting}
              className="bg-primary text-white"
              type="submit"
            >
              {" "}
              Send Mail
            </Button>
          </div>
        </form>
      </div>
    </ModalContainer>
  );
};

const MailsSection = ({ queryDetails, refetchQueryDetails }) => {
  const [composeMail, setComposeMail] = useState(false);

  const tbColumns = [
    { key: "to", label: "To" },
    { key: "subject", label: "Subject" },
    { key: "createdAt", label: "Date" },
  ];
  console.log(queryDetails?.mails);
  return (
    <div className="w-full flex flex-col gap-[20px] min-w-0">
      <div className="flex flex-row items-center justify-between min-w-0">
        <span className="flex flex-row gap-[20px] min-w-0">
          <Button
            onClick={() => setComposeMail(true)}
            className="bg-primary text-white"
          >
            Compose
          </Button>
          <Button>
            <TbInfoCircleFilled />
            {queryDetails?.email}
          </Button>
        </span>
      </div>

      <div>
        <TableLayout columns={tbColumns}>
          {queryDetails?.mails?.length > 0 ? (
            queryDetails?.mails.map((row) => (
              <tr key={row.id} className="h-[30px] rounded-lg">
                {tbColumns.map((col) => (
                  <td
                    key={col.key}
                    className="text-sm text-text-primary align-top"
                  >
                    {col.key === "to" ? (
                      <span className="inline-flex gap-[4px] items-center min-w-0">
                        <FaArrowAltCircleLeft className="text-primary" />
                        <h1>{row?.to}</h1>
                      </span>
                    ) : col.key === "createdAt" ? (
                      <h1>{formatDate(row?.createdAt)}</h1>
                    ) : (
                      row[col.key]
                    )}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td className="text-text-secondary text-center">
                No Record Found
              </td>
            </tr>
          )}
        </TableLayout>
      </div>

      {composeMail && (
        <ComposeMail
          onChange={() => setComposeMail(false)}
          queryDetails={queryDetails}
          refetchQueryDetails={refetchQueryDetails}
        />
      )}
    </div>
  );
};

export default MailsSection;
