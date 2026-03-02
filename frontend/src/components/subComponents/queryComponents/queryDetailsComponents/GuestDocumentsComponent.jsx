import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import TableLayout from "../../../../layout/TableLayout";
import axiosInstance from "../../../../utils/axiosInstance";
import formatDate from "../../../../utils/formateDate";
import Button from "../../../ui/Button";
import InputBox from "../../../ui/InputBox";
import ModalContainer from "../../../ui/ModalContainer";
import Selector from "../../../ui/Selector";

const AddGuest = ({ onChange, queryDetails, refetchQueryDetails }) => {
  // const { user } = useSelector((state) => state.auth)
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm({
    defaultValues: {
      firstName: queryDetails?.firstName,
      lastName: queryDetails?.lastName,
    },
  });

  const onFormSubmit = async (data) => {
    const payload = {
      ...data,
      _id: queryDetails?._id,
    };

    try {
      const res = await axiosInstance.post(`query/create/guest`, payload);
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
      <div className="w-full max-w-[95%] sm:max-w-[600px] bg-white rounded-2xl p-4 sm:p-6 flex flex-col gap-5 min-w-0 max-h-[90vh] overflow-y-auto">
        <span className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 min-w-0">
          <h1 className="text-[24px] font-semibold">Add Guest </h1>
          <Button onClick={() => onChange()} className="w-full sm:w-auto justify-center">X</Button>
        </span>

        <form
          onSubmit={handleSubmit(onFormSubmit)}
          className="flex flex-col gap-6 min-w-0"
        >
          <div className="flex flex-col sm:flex-row gap-4 min-w-0">
            <InputBox
              label="First Name"
              id="firstName"
              register={register}
              type="text"
              placeholder="Alice"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "First name is required !" }}
              errorMessage={errors?.firstName?.message}
            />

            <InputBox
              label="Last Name"
              id="lastName"
              register={register}
              type="text"
              placeholder="Adove"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "Last name is required !" }}
              errorMessage={errors?.lastName?.message}
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 min-w-0">
            <Selector
              control={control}
              id={"gender"}
              label="Gender"
              register={register}
              setValue={setValue}
              options={[
                { label: "Male", value: "male" },
                { label: "Female", value: "female" },
                { label: "Other", value: "other" },
              ]}
              className="w-full"
              required
            />
            <InputBox
              label="Date of Birth"
              id="dateOfBirth"
              register={register}
              type="date"
              placeholder="DD-MM-YYYY"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "Date of Birth  required !" }}
              errorMessage={errors?.dateOfBirth?.message}
            />
          </div>

          <InputBox
            label="Marrige Anniversary"
            id="marriageAnniversary"
            register={register}
            type="date"
            placeholder="DD-MM-YYYY"
            className="w-full sm:w-1/2"
            bg="bg-white"
          />

          <div className="flex justify-end min-w-0">
            <Button
              loading={isSubmitting}
              className="w-full sm:w-auto bg-primary text-white justify-center"
              type="submit"
            >
              Save
            </Button>
          </div>
        </form>
      </div>
    </ModalContainer>
  );
};

const EditGuest = ({
  onChange,
  queryDetails,
  refetchQueryDetails,
  selectedGuest,
}) => {
  // const { user } = useSelector((state) => state.auth)
  const {
    register,
    control,
    setValue,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm();

  const onFormSubmit = async (data) => {
    console.log(queryDetails);
    const payload = {
      ...data,
      guestId: selectedGuest?._id,
      _id: queryDetails?._id,
    };

    try {
      const res = await axiosInstance.post(`query/update/guest`, payload);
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

  useEffect(() => reset(selectedGuest), []);

  return (
    <ModalContainer>
      <div className="w-full max-w-[95%] sm:max-w-[600px] bg-white rounded-2xl p-4 sm:p-6 flex flex-col gap-5 min-w-0 max-h-[90vh] overflow-y-auto">
        <span className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 min-w-0">
          <h1 className="text-[24px] font-semibold">Edit Guest </h1>
          <Button onClick={() => onChange()} className="w-full sm:w-auto justify-center">X</Button>
        </span>

        <form
          onSubmit={handleSubmit(onFormSubmit)}
          className="flex flex-col gap-6 min-w-0"
        >
          <div className="flex flex-col sm:flex-row gap-4 min-w-0">
            <InputBox
              label="First Name*"
              id="firstName"
              register={register}
              type="text"
              placeholder="Alice"
              className="w-full"
              bg="bg-white"
              required
            />

            <InputBox
              label="Last Name*"
              id="lastName"
              register={register}
              type="text"
              placeholder="Adove"
              className="w-full"
              bg="bg-white"
              required
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 min-w-0">
            <Selector
              control={control}
              id={"gender"}
              label="Gender*"
              register={register}
              setValue={setValue}
              options={[
                { label: "Male", value: "male" },
                { label: "Female", value: "female" },
                { label: "Other", value: "other" },
              ]}
              className="w-full"
              required
            />
            <InputBox
              label="Date of Birth*"
              id="dateOfBirth"
              register={register}
              type="date"
              placeholder="DD-MM-YYYY"
              className="w-full"
              bg="bg-white"
              required
            />
          </div>

          <InputBox
            label="Marrige Anniversary"
            id="marriageAnniversary"
            register={register}
            type="date"
            placeholder="DD-MM-YYYY"
            className="w-full sm:w-1/2"
            bg="bg-white"
          />

          <div className="flex justify-end min-w-0">
            <Button
              loading={isSubmitting}
              className="w-full sm:w-auto bg-primary text-white justify-center"
              type="submit"
            >
              {" "}
              Save{" "}
            </Button>
          </div>
        </form>
      </div>
    </ModalContainer>
  );
};

const UploadDocuments = ({
  onChange,
  queryDetails,
  refetchQueryDetails,
  selectedGuest,
}) => {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();

  const onFormSubmit = async (data) => {
    const formData = new FormData();
    // take the first file from each FileList
    if (data.govId?.[0]) formData.append("govId", data.govId[0]);
    if (data.passportFront?.[0])
      formData.append("passportFront", data.passportFront[0]);
    if (data.passportBack?.[0])
      formData.append("passportBack", data.passportBack[0]);
    if (data.visa?.[0]) formData.append("visa", data.visa[0]);

    formData.append("guestId", selectedGuest?._id);
    formData.append("_id", queryDetails?._id);

    try {
      const res = await axiosInstance.post(
        `query/create/guest/documents`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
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
      <div className="w-full max-w-[95%] sm:max-w-lg mx-auto flex flex-col gap-5 bg-white p-4 sm:p-6 rounded-2xl shadow-lg min-w-0 max-h-[90vh] overflow-y-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 min-w-0">
          <h1 className="text-xl font-semibold">Upload Documents</h1>
          <Button onClick={onChange} className="w-full sm:w-auto justify-center px-2 py-1 text-sm">
            ✕
          </Button>
        </div>

        <form
          onSubmit={handleSubmit(onFormSubmit)}
          className="flex flex-col gap-4 min-w-0"
        >
          {[
            { name: "govId", label: "Gov ID (PAN, Aadhaar, etc.)" },
            { name: "passportFront", label: "Passport Front" },
            { name: "passportBack", label: "Passport Back" },
            { name: "visa", label: "Visa" },
          ].map((field) => (
            <div key={field.name} className="flex flex-col gap-1 min-w-0">
              <label className="font-medium text-sm text-text-secondary">
                {field.label}
              </label>
              <input
                type="file"
                {...register(field.name)}
                className="block w-full text-sm text-gray-900
                           file:mr-3 file:py-2 file:px-3
                           file:rounded-md file:border-0
                           file:text-sm file:font-medium
                           file:bg-primary/10 file:text-primary
                           hover:file:bg-primary/20"
              />
            </div>
          ))}

          <div className="flex justify-end min-w-0">
            <Button
              loading={isSubmitting}
              className="w-full sm:w-auto bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium justify-center"
              type="submit"
            >
              Upload Documents
            </Button>
          </div>
        </form>
      </div>
    </ModalContainer>
  );
};

const PreviewDocs = ({ selectedGuest, onChange }) => {
  const [fullImage, setFullImage] = useState(null);

  const images = [
    {
      label: "Gov ID (PAN, Aadhaar, etc.)",
      src: selectedGuest?.documents?.govId,
      alt: "Gov ID",
    },
    {
      label: "Passport Front",
      src: selectedGuest?.documents?.passportFront,
      alt: "Passport Front",
    },
    {
      label: "Passport Back",
      src: selectedGuest?.documents?.passportBack,
      alt: "Passport Back",
    },
    {
      label: "Visa",
      src: selectedGuest?.documents?.visa,
      alt: "Visa",
    },
  ];

  return (
    <ModalContainer>
      <div className="w-full max-w-[95%] sm:max-w-lg mx-auto flex flex-col gap-5 bg-white p-4 sm:p-6 rounded-2xl shadow-lg min-w-0 max-h-[90vh] overflow-y-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 min-w-0">
          <h1 className="text-xl font-semibold">Uploaded Documents</h1>
          <Button onClick={onChange} className="w-full sm:w-auto justify-center px-2 py-1 text-sm">
            ✕
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {images.map(
            (img) =>
              img.src && (
                <div
                  key={img.label}
                  className="flex flex-col items-start gap-2 border border-border-color rounded-xl p-3 min-w-0"
                >
                  <label className="font-medium text-sm text-text-secondary">
                    {img.label}
                  </label>
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-28 sm:h-32 w-full max-w-full object-contain rounded-md cursor-pointer hover:opacity-90"
                    onClick={() => setFullImage(img)}
                  />
                  <span className="text-xs text-gray-500">
                    Click image to view full screen
                  </span>
                </div>
              )
          )}
        </div>
      </div>

      {/* Fullscreen lightbox */}
      {fullImage && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 min-w-0"
          onClick={() => setFullImage(null)}
        >
          <img
            src={fullImage.src}
            alt={fullImage.alt}
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg shadow-xl"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            className="absolute top-4 right-4 text-white text-2xl font-bold"
            onClick={() => setFullImage(null)}
          >
            ✕
          </button>
        </div>
      )}
    </ModalContainer>
  );
};

const GuestDocumentSection = ({ queryDetails, refetchQueryDetails }) => {
  const [addGuest, setAddGuest] = useState(false);
  const [editGuest, setEditGuest] = useState(false);
  const [previewDocs, setPreviewDocs] = useState(false);
  const [uploadDocuments, setUploadDocuments] = useState(false);
  const [selectedGuest, setSelectedGuest] = useState(null);

  const tbColumns = [
    { key: "firstName", label: "First Name" },
    { key: "lastName", label: "Last Name" },
    { key: "gender", label: "Gender" },
    { key: "dateOfBirth", label: "Date of Birth" },
    { key: "marriageAnniversary", label: "Marriage Anniversary" },
    { key: "viewDocs", label: "Uploaded Docs" },
    { key: "documentEdit", label: "Actions" },
  ];

  return (
    <div className="w-full flex flex-col gap-5 min-w-0">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-3 min-w-0">
        <h1 className="font-outfit font-semibold text-lg text-text-primary">
          Guest Documents
        </h1>
        <Button
          onClick={() => setAddGuest(true)}
          className="w-full sm:w-auto justify-center bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium"
        >
          + Add Guest
        </Button>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto rounded-xl">
        <TableLayout columns={tbColumns} className="w-full">
          {queryDetails?.guestDetails.map((row) => (
            <tr key={row._id} className="h-11">
              {tbColumns.map((col) => (
                <td
                  key={col.key}
                  className="px-2 py-2 text-sm text-text-primary align-middle whitespace-nowrap"
                >
                  {col.key === "dateOfBirth" ? (
                    <span>{formatDate(row?.dateOfBirth)}</span>
                  ) : col.key === "marriageAnniversary" ? (
                    <span>
                      {row?.marriageAnniversary &&
                        formatDate(row?.marriageAnniversary)}
                    </span>
                  ) : col.key === "viewDocs" ? (
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewDocs(true);
                        setSelectedGuest(row);
                      }}
                      className="text-primary underline text-xs font-medium"
                    >
                      View
                    </button>
                  ) : col.key === "documentEdit" ? (
                    <div className="flex flex-wrap gap-2 min-w-0">
                      <Button
                        onClick={() => {
                          setSelectedGuest(row);
                          setUploadDocuments(true);
                        }}
                        className="bg-primary/10 text-primary px-3 py-1 rounded-md text-xs"
                      >
                        Documents
                      </Button>
                      <Button
                        onClick={() => {
                          setSelectedGuest(row);
                          setEditGuest(true);
                        }}
                        className="bg-primary/10 text-primary px-3 py-1 rounded-md text-xs"
                      >
                        Edit
                      </Button>
                    </div>
                  ) : (
                    row[col.key]
                  )}
                </td>
              ))}
            </tr>
          ))}
        </TableLayout>
      </div>

      {/* Modals */}
      {addGuest && (
        <AddGuest
          onChange={() => setAddGuest(false)}
          queryDetails={queryDetails}
          refetchQueryDetails={refetchQueryDetails}
        />
      )}

      {editGuest && (
        <EditGuest
          selectedGuest={selectedGuest}
          onChange={() => setEditGuest(false)}
          queryDetails={queryDetails}
          refetchQueryDetails={refetchQueryDetails}
        />
      )}

      {uploadDocuments && (
        <UploadDocuments
          selectedGuest={selectedGuest}
          onChange={() => setUploadDocuments(false)}
          queryDetails={queryDetails}
          refetchQueryDetails={refetchQueryDetails}
        />
      )}

      {previewDocs && (
        <PreviewDocs
          selectedGuest={selectedGuest}
          onChange={() => setPreviewDocs(false)}
        />
      )}
    </div>
  );
};

export default GuestDocumentSection;
