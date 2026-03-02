import Button from "../../../ui/Button";
import DashLine from "../../../minorComponent/DashLine";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../../../../utils/axiosInstance";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import { AddItinerary } from "../../ItinerariesComponents";
import ModalContainer from "../../../ui/ModalContainer";
import { alertIcon } from "../../../../assets/customIcons";
import { BuildBanner, logo } from "../../../../assets/images";
import { useSelector } from "react-redux";
import formatDate from "../../../../utils/formateDate";
import {
  daysFromDate,
  fomatedDateWithWeekDay,
} from "../../../../utils/daysFromDate";
import TableLayout from "../../../../layout/TableLayout";
import { useForm } from "react-hook-form";
import InputBox from "../../../ui/InputBox";
import TextAreaBox from "../../../ui/TextAreaBox";
import { ShareProposal } from "../../ItineraryBuildForms/ShareItinerary";

const ProposalsSection = ({ queryDetails, refetchQueryDetails }) => {
  const navigate = useNavigate();

  const [addItineraries, setAddItineraries] = useState(false);
  const [editProposal, setEditProporal] = useState(false);
  const [editProposalDetails, setEditProporalDetails] = useState();

  const [confirmProposalId, setConfirmProposalId] = useState(null);
  const [confirmModel, setConfirmModel] = useState(false);
  const [viewQuotation, setViewQuotation] = useState(false);
  return (
    <div className="w-full flex flex-col gap-[20px] min-w-0">
      <div className="flex flex-row items-center justify-between w-full flex-wrap gap-[20px] min-w-0">
        <h1 className="font-outfit font-bold text-[20px]">Proposal</h1>
        <span className="flex flex-row gap-[20px] flex-wrap min-w-0">
          <Button className="bg-primary text-white">All Proposal</Button>
          {/* <Button>Archived Proposal</Button> */}
        </span>
      </div>
      {/* { confirmed, itinerary, _id } */}
      <div className="flex flex-col gap-[10px] min-w-0">
        {queryDetails?.proposals?.length > 0 ? (
          queryDetails.proposals?.map((proposal) => (
            <div
              key={proposal?._id}
              className="bg-primary/5 p-4 sm:p-[20px] rounded-[15px] flex flex-col lg:flex-row gap-[20px] min-w-0"
            >
              <img
                src={proposal?.itinerary?.coverImage || BuildBanner}
                alt="image"
                className="w-full lg:w-[40%] object-cover rounded-[20px]"
              />
              <div className="flex flex-col w-full gap-[10px] min-w-0">
                <div className="flex flex-col sm:flex-row justify-between gap-[10px] min-w-0">
                  <span className="flex flex-col min-w-0">
                    <h1 className="font-outfit font-bold text-lg md:text-xl truncate text-wrap">{proposal?.itinerary?.itineraryName}</h1>
                    <h3 className="text-wrap">
                      {proposal?.itinerary?.destinations?.join(",") || proposal?.itinerary?.destination}
                    </h3>
                  </span>

                  <span className="flex flex-col sm:flex-row gap-2 sm:gap-[10px] w-full sm:w-auto min-w-0">
                    <Button
                      className="w-full sm:w-auto justify-center"
                      onClick={() => {
                        navigate(
                          `/proposal-build/${proposal?._id}/${queryDetails?._id}`
                        );
                      }}
                    >
                      View
                    </Button>
                    <Button
                      onClick={() => {
                        setEditProporal(true);
                        setEditProporalDetails(proposal);
                      }}
                      className="w-full sm:w-auto justify-center bg-primary text-white"
                    >
                      Edit
                    </Button>
                  </span>
                </div>

                <DashLine />
                <div className="flex flex-col gap-[10px] min-w-0">
                  <div className="flex flex-col sm:flex-row sm:gap-[35px] min-w-0">
                    <span className="flex gap-2">
                      <h1 className="font-semibold">Pax: </h1>
                      <h3>
                        Adult {proposal?.itinerary?.adult} Child{" "}
                        {proposal?.itinerary?.child}
                      </h3>
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-[35px] min-w-0">
                    <span className="flex gap-2">
                      <h1 className="font-semibold">From: </h1>
                      <h3>{proposal?.itinerary?.startDate}</h3>
                    </span>
                    <span className="flex gap-2">
                      <h1 className="font-semibold">To: </h1>
                      <h3>{proposal?.itinerary?.endDate}</h3>
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-[35px] min-w-0">
                    <span className="flex gap-2">
                      <h1 className="font-semibold">By: </h1>
                      <h3>{proposal?.itinerary?.user?.firstName}</h3>
                    </span>
                    <span className="flex gap-2">
                      <h1 className="font-semibold">Created: </h1>
                      <h3>
                        {proposal?.itinerary?.createdAt.split("T")[0]}
                      </h3>
                    </span>
                  </div>
                </div>
                <DashLine />
                <h1 className="text-center font-bold text-lg">
                  {proposal?.itinerary?.priceDetails?.finalPrice?.toLocaleString(
                    "en-US"
                  )}{" "}
                  Rs
                </h1>
                <DashLine />
                <Button
                  onClick={() => {
                    setConfirmProposalId(proposal);
                    setConfirmModel(true);
                  }}
                  className="bg-green-100 justify-center w-full sm:w-auto"
                >
                  {proposal?.confirmed ? "Confirmed" : "Make Confirm"}
                </Button>
                <Button
                  onClick={() => {
                    setConfirmProposalId(proposal);
                    setViewQuotation(true);
                  }}
                  className="bg-primary text-white justify-center w-full sm:w-auto"
                >
                  + View Quotation
                </Button>
              </div>
            </div>
          ))
        ) : (
          <h1>No Proposal Found Add New Proposal</h1>
        )}
      </div>

      <div className="flex flex-col sm:flex-row justify-between gap-3 min-w-0 w-full">
        <Button
          onClick={() => setAddItineraries(true)}
          className="w-full sm:w-[40%] bg-primary text-white justify-center"
        >
          + Create Itinerary
        </Button>
        <Button
          onClick={() => {
            navigate(
              `/queries/queries-details/add-proposal?queryId=${queryDetails?._id}&branch=${queryDetails?.branch?._id}`
            );
          }}
          className="w-full sm:w-[40%] justify-center"
        >
          + Insert Itinerary
        </Button>
      </div>

      {addItineraries && (
        <AddItinerary
          onChange={() => setAddItineraries(false)}
          branch={queryDetails?.branch}
          queryDetails={queryDetails}
        />
      )}
      {editProposal && (
        <EditProposal
          onChange={() => setEditProporal(false)}
          branch={queryDetails?.branch}
          queryDetails={queryDetails}
          defaultData={editProposalDetails}
        />
      )}
      {confirmModel && (
        <ConfirmModel
          onChange={() => setConfirmModel(false)}
          proposalDetails={confirmProposalId}
          queryId={queryDetails?._id}
          refetchQueryDetails={refetchQueryDetails}
        />
      )}

      {viewQuotation && (
        <ViewQuotation
          onChange={() => setViewQuotation(false)}
          proposalDetails={confirmProposalId}
          queryDetails={queryDetails}
          refetchQueryDetails={refetchQueryDetails}
        />
      )}
    </div>
  );
};

const ConfirmModel = ({
  proposalDetails,
  queryId,
  onChange,
  refetchQueryDetails,
}) => {
  const handleConfirm = async () => {
    const payload = {
      proposalId: proposalDetails?._id,
      _id: queryId,
    };
    try {
      const res = await axiosInstance.post("/query/confirm/itinerary", payload);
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
      <div className="w-full max-w-[95%] sm:max-w-[500px] max-h-[90vh] overflow-y-auto bg-white rounded-2xl sm:rounded-[40px] p-4 sm:p-[20px] flex flex-col gap-[20px] min-w-0">
        <div className="flex flex-row justify-between items-center min-w-0">
          <h1 className="font-outfit font-bold text-xl sm:text-[32px] text-text-primary">
            Alert
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[10px] w-full justify-center items-center min-w-0">
          <img src={alertIcon} alt="Alert Img" className="w-16 h-16 sm:w-auto sm:h-auto" />
          <h1 className="font-outfit font-medium text-lg sm:text-[30px] text-text-primary text-center leading-tight">
            You are about to confirm an itinerary
          </h1>
          <h3 className="font-outfit font-normal text-base sm:text-[21px] text-text-secondary text-center">
            This action cannot be undone
          </h3>
        </div>

        <div className="flex flex-col sm:flex-row justify-center w-full gap-3 sm:gap-[10px] min-w-0 mt-4 sm:mt-0">
          <Button
            onClick={() => handleConfirm()}
            className="w-full sm:!w-[50%] bg-primary text-center text-white justify-center"
          >
            Confirm itinerary
          </Button>
        </div>
      </div>
    </ModalContainer>
  );
};

const ViewQuotation = ({ proposalDetails, queryDetails, onChange }) => {
  const { user } = useSelector((state) => state.auth);

  const [dayWiseBuildItems, setDayWiseBuildItems] = useState({});

  const [shareItinerary, setShareItinerary] = useState(false);
  const navigate = useNavigate();
  const formateDayWiseBuildItems = (build) => {
    if (!Array.isArray(build)) {
      return {};
    }
    const result = {};
    build.forEach((dayBlock) => {
      const { day, ...categories } = dayBlock;
      const formattedDay = fomatedDateWithWeekDay(new Date(day));
      if (!result[formattedDay]) result[formattedDay] = [];
      Object.keys(categories).forEach((key) => {
        if (Array.isArray(categories[key])) {
          categories[key].forEach((item) => {
            result[formattedDay].push({
              service: key,
              ...item,
              buildId: categories?._id,
            });
          });
        }
      });
    });

    setDayWiseBuildItems(result);
  };

  const tbColumns = [
    { key: "service", label: "Service" },
    { key: "name", label: "Name" },
    { key: "date", label: "Date" },
  ];

  useEffect(() => {
    formateDayWiseBuildItems(proposalDetails?.itinerary?.build);
  }, [proposalDetails?.itinerary?.build]);

  return (
    <>
      <ModalContainer>
        <div className="w-full max-w-[95%] lg:max-w-[1000px] max-h-[90vh] overflow-y-auto bg-white rounded-2xl sm:rounded-[40px] p-4 sm:p-[20px] flex flex-col gap-[20px] min-w-0">
          <div className="flex flex-row justify-between items-center min-w-0">
            <h1 className="font-outfit font-bold text-xl sm:text-[32px] text-text-primary">
              View Quotation
            </h1>
            <Button onClick={onChange}>X</Button>
          </div>

          <div className="flex flex-col gap-[10px] w-full min-w-0">
            <span className="flex items-center w-full justify-center min-w-0">
              <img
                className="text-center w-[150px] sm:w-[200px]"
                src={logo}
                alt="Quotation"
              />
            </span>

            <p className="font-outfit text-sm sm:text-[16px] text-text-secondary text-start">
              <b className="text-text-primary">
                Dear {queryDetails?.firstName} {queryDetails?.lastName},
              </b>
              <br />
              This is Tripocio and I will be working with you to plan your trip
              to{" "}
              <b className="text-text-primary capitalize">
                {queryDetails?.destination}
              </b>
              .
              <br />
              Please find below details for your trip and feel free to call me
              at <b>{user?.mobile}</b> or{" "}
              <Link
                to={`/proposal-final/${proposalDetails?._id}/${queryDetails?._id}`}
                className="text-primary"
              >
                click here{" "}
              </Link>
              for more info.
            </p>
          </div>

          <div className="bg-[#F2F3F7] p-3 sm:p-[16px] rounded-[12px]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-sm sm:text-[16px]">
              <div className="flex gap-2">
                <span className="font-semibold shrink-0">Query Id:</span>
                <span className="truncate">#{queryDetails?.count}</span>
              </div>
              <div className="flex gap-2">
                <span className="font-semibold shrink-0">Nights:</span>
                <span className="truncate">
                  {daysFromDate(
                    proposalDetails?.itinerary?.startDate,
                    proposalDetails?.itinerary?.endDate
                  ) - 1}{" "}
                  Night &{" "}
                  {daysFromDate(
                    proposalDetails?.itinerary?.startDate,
                    proposalDetails?.itinerary?.endDate
                  )}{" "}
                  Days
                </span>
              </div>
              <div className="flex gap-2">
                <span className="font-semibold shrink-0">Destination:</span>
                <span className="truncate">
                  {proposalDetails?.itinerary?.destinations?.slice()?.toString() || proposalDetails?.itinerary?.destination}
                </span>
              </div>
              <div className="flex gap-2">
                <span className="font-semibold shrink-0">Query Date:</span>
                <span className="truncate">{formatDate(queryDetails?.createdAt)}</span>
              </div>
              <div className="flex gap-2">
                <span className="font-semibold shrink-0">Adult(s):</span>
                <span className="truncate">{proposalDetails?.itinerary?.adult}</span>
              </div>
              <div className="flex gap-2">
                <span className="font-semibold shrink-0">Child(ren):</span>
                <span className="truncate">{proposalDetails?.itinerary?.child}</span>
              </div>
              <div className="flex gap-2">
                <span className="font-semibold shrink-0">Start Date:</span>
                <span className="truncate">{formatDate(proposalDetails?.itinerary?.startDate)}</span>
              </div>
              <div className="flex gap-2">
                <span className="font-semibold shrink-0">End Date:</span>
                <span className="truncate">{formatDate(proposalDetails?.itinerary?.endDate)}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[30px] min-w-0">
            <h1 className="bg-[#E9F7EF] px-4 py-2 rounded font-semibold text-base sm:text-[18px] text-green-700 break-words whitespace-normal">
              Total Package Price:{" "}
              {proposalDetails?.itinerary?.priceDetails?.totalPrice} INR
            </h1>
            <div className="flex flex-col gap-[20px] min-w-0">
              <h1 className="font-outfit font-semibold text-xl sm:text-[30px] text-text-primary">
                Itinerary Details
              </h1>

              {Object.keys(dayWiseBuildItems).length > 0 ? (
                Object?.entries(dayWiseBuildItems)?.map(
                  ([dayLabel, items], dayIdx) => (
                    <div className="flex flex-col gap-[5px] min-w-0 overflow-x-auto" key={dayLabel}>
                      <h1 className="text-base sm:text-lg font-semibold">
                        Day {dayIdx + 1} - {dayLabel}
                      </h1>
                      <div className="min-w-[500px] w-full">
                        <TableLayout columns={tbColumns}>
                          {items.map((row, idx) => (
                            <tr
                              onClick={() =>
                                navigate(`/itinerary-build/${row._id}`)
                              }
                              key={row._id || row.id || row.name || idx}
                              className="h-[30px] rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                            >
                              {tbColumns.map((col) => (
                                <td
                                  key={col.key}
                                  className="text-sm text-text-primary align-top capitalize px-2 sm:px-4 py-2"
                                >
                                  {col.key === "name"
                                    ? `${row.firstName || ""} ${row.lastName || row.name || ""
                                      }`.trim()
                                    : col.key === "date"
                                      ? `${formatDate(
                                        row.date || row?.checkInDate
                                      )}`
                                      : row[col.key]}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </TableLayout>
                      </div>
                    </div>
                  )
                )
              ) : (
                <h1>No Record Found</h1>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center w-full gap-3 sm:gap-[10px] min-w-0">
            <Button
              onClick={() => setShareItinerary(true)}
              className="w-full sm:!w-[50%] bg-primary text-center text-white justify-center"
            >
              Send To Email
            </Button>
          </div>
        </div>
      </ModalContainer>
      {shareItinerary && (
        <ShareProposal
          onChange={() => setShareItinerary(false)}
          branch={queryDetails?.branch}
          proposalId={proposalDetails?._id}
          queryId={queryDetails?._id}
        />
      )}
    </>
  );
};

const EditProposal = ({ onChange, branch, queryDetails, defaultData }) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { isSubmitting },
  } = useForm();
  const navigate = useNavigate();

  const onFormSubmit = async (data) => {
    const destinationsArray = data?.destinations.split(",");
    const payload = {
      ...data,
      adult: Number(data?.adult || 0),
      child: Number(data?.child || 0),
      destinations: destinationsArray,
      branch: branch._id,
    };
    try {
      const res = await axiosInstance.post(
        `query/${queryDetails?._id}/proposals/${defaultData?._id}/itinerary/update`,
        payload,
        {
          params: { state: "initial" },
        }
      );

      if (res.data.success) {
        navigate(
          `/proposal-build/${res?.data?.proposal?._id}/${queryDetails?._id}`
        );
      }
    } catch (error) {
      console.log(error);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    reset({
      ...defaultData?.itinerary,
      destinations: defaultData?.itinerary?.destinations?.toString() || defaultData?.itinerary?.destination || "",
    });
  }, [defaultData?.itinerary, reset]);

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="
      w-full
      max-w-[95%]
      sm:max-w-[600px]
      bg-white
      rounded-2xl sm:rounded-[40px]
      p-4 sm:p-6
      flex flex-col
      gap-8 sm:gap-[59px]
      min-w-0
      max-h-[90vh]
      overflow-y-auto
    "
      >
        {/* HEADER */}
        <div className="flex flex-row justify-between items-center min-w-0">
          <h1 className="font-outfit font-bold text-xl sm:text-[32px] text-text-primary">
            Itinerary Setup
          </h1>
          <Button type="button" onClick={onChange}>
            X
          </Button>
        </div>

        {/* FORM BODY */}
        <div className="flex flex-col gap-5 sm:gap-[22px] w-full min-w-0">

          <InputBox
            label="Itinerary Name*"
            id="itineraryName"
            register={register}
            type="text"
            placeholder="Itinerary Name*"
            className="!w-full"
            bg="bg-white"
            required
          />

          {/* START / END DATE */}
          <div className="w-full flex flex-col sm:flex-row gap-4 sm:gap-[22px] min-w-0">
            <InputBox
              label="Start Date*"
              id="startDate"
              max={watch("endDate")}
              register={register}
              type="date"
              className="w-full"
              bg="bg-white"
              required
            />

            <InputBox
              label="End Date*"
              id="endDate"
              min={watch("startDate")}
              register={register}
              type="date"
              className="w-full"
              bg="bg-white"
              required
            />
          </div>

          {/* ADULT / CHILD */}
          <div className="w-full flex flex-col sm:flex-row gap-4 sm:gap-[22px] min-w-0">
            <InputBox
              label="Adult*"
              id="adult"
              register={register}
              type="number"
              placeholder="0"
              className="w-full"
              bg="bg-white"
              required
            />

            <InputBox
              label="Child*"
              id="child"
              register={register}
              type="number"
              placeholder="1"
              className="w-full"
              bg="bg-white"
              required
            />
          </div>

          <InputBox
            label="Destinations*"
            id="destinations"
            register={register}
            type="text"
            placeholder="Indore , Ujjain , Bhopal"
            className="w-full"
            bg="bg-white"
            required
          />

          <TextAreaBox
            label="Notes*"
            id="notes"
            register={register}
            placeholder="Notes"
            className="w-full"
            bg="bg-white"
            required
          />
        </div>

        {/* FOOTER BUTTONS */}
        <div className="flex flex-col sm:flex-row justify-end w-full gap-3 min-w-0">
          <Button
            type="button"
            onClick={onChange}
            className="w-full sm:!w-[50%] justify-center border border-border-color"
          >
            Cancel
          </Button>

          <Button
            loading={isSubmitting}
            type="submit"
            className="w-full sm:!w-[50%] bg-primary text-white justify-center"
          >
            Save
          </Button>
        </div>
      </form>
    </ModalContainer>
  );
};

export default ProposalsSection;
