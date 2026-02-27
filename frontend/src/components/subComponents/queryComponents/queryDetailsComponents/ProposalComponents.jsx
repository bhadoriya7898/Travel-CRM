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
              className="bg-primary/5 p-[20px] rounded-[15px] min-h-[268px] flex flex-col flex-col lg:flex-row gap-[20px] min-w-0"
            >
              <img
                src={proposal?.itinerary?.coverImage || BuildBanner}
                alt="image"
                className="h-full rounded-[20px] w-[40%]"
              />
              <div className="flex flex-col w-full gap-[10px] min-w-0">
                <div className="flex flex-row justify-between flex-wrap gap-[10px] min-w-0">
                  <span className="flex flex-col min-w-0">
                    <h1>{proposal?.itinerary?.itineraryName}</h1>
                    <h3 className="text-wrap">
                      {proposal?.itinerary?.destinations?.join(",") || proposal?.itinerary?.destination}
                    </h3>
                  </span>

                  <span className="flex flex-row gap-[10px] min-w-0">
                    <Button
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
                      className="bg-primary text-white"
                    >
                      Edit
                    </Button>
                  </span>
                </div>

                <DashLine />
                <div className="flex flex-col gap-[10px] min-w-0">
                  <div className="flex flex-row gap-[35px] min-w-0">
                    <span>
                      <h1>Pax </h1>
                      <h3>
                        @ Adult {proposal?.itinerary?.adult} Child{" "}
                        {proposal?.itinerary?.adult}
                      </h3>
                    </span>
                  </div>
                  <div className="flex flex-row gap-[35px] min-w-0">
                    <span className="">
                      <h1>From </h1>
                      <h3>{proposal?.itinerary?.startDate}</h3>
                    </span>
                    <span>
                      <h1>To </h1>
                      <h3>{proposal?.itinerary?.endDate}</h3>
                    </span>
                  </div>
                  <div className="flex flex-row gap-[35px] min-w-0">
                    <span>
                      <h1>By {proposal?.itinerary?.user?.firstName}</h1>
                    </span>
                    <span>
                      <h1>
                        Created: {proposal?.itinerary?.createdAt.split("T")[0]}
                      </h1>
                    </span>
                  </div>
                </div>
                <DashLine />
                <h1 className="text-center">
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
                  className="bg-green-100 justify-center"
                >
                  {proposal?.confirmed ? "Confirmed" : "Make Confirm"}
                </Button>
                <Button
                  onClick={() => {
                    setConfirmProposalId(proposal);
                    setViewQuotation(true);
                  }}
                  className="bg-primary text-white justify-center"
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

      <div className="flex flex-row justify-between min-w-0">
        <Button
          onClick={() => setAddItineraries(true)}
          className="w-[40%] bg-primary text-white justify-center"
        >
          + Create Itinerary
        </Button>
        <Button
          onClick={() => {
            navigate(
              `/queries/queries-details/add-proposal?queryId=${queryDetails?._id}&branch=${queryDetails?.branch?._id}`
            );
          }}
          className="w-[40%] justify-center"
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
      <div className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[20px] min-w-0">
        <div className="flex flex-row justify-between items-center min-w-0">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Alert
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[10px] w-full justify-center items-center min-w-0">
          <img src={alertIcon} alt="Alert Img" />
          <h1 className="font-outfit font-medium text-[30px] text-text-primary text-center">
            You are about to confirm an itinerary
          </h1>
          <h3 className="font-outfit font-normal text-[21px] text-text-secondary text-center">
            This action cannot be undone
          </h3>
        </div>

        <div className="flex justify-center w-full gap-[10px] min-w-0">
          <Button
            onClick={() => handleConfirm()}
            className="bg-primary text-center text-white !w-[50%] justify-center"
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
        <div className="w-[961px] max-w-[80%] bg-white rounded-[40px] p-[20px] flex flex-col gap-[20px] min-w-0">
          <div className="flex flex-row justify-between items-center min-w-0">
            <h1 className="font-outfit font-bold text-[32px] text-text-primary">
              View Quotation
            </h1>
            <Button onClick={onChange}>X</Button>
          </div>

          <div className="flex flex-col gap-[10px] w-full min-w-0">
            <span className="flex items-center w-full justify-center min-w-0">
              <img
                className="text-center w-[200px]"
                src={logo}
                alt="Quotation"
              />
            </span>

            <p className="font-outfit text-[16px] text-text-secondary text-start">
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

          <div className="bg-[#F2F3F7] p-[16px] rounded-[12px]">
            <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-[16px]">
              <span className="font-semibold">Query Id:</span>
              <span>#{queryDetails?.count}</span>
              <span className="font-semibold">Nights:</span>
              <span>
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
              <span className="font-semibold">Destination:</span>
              <span>
                {proposalDetails?.itinerary?.destinations?.slice()?.toString() || proposalDetails?.itinerary?.destination}
              </span>
              <span className="font-semibold">Query Date:</span>
              <span>{formatDate(queryDetails?.createdAt)}</span>
              <span className="font-semibold">Adult(s):</span>
              <span>{proposalDetails?.itinerary?.adult}</span>
              <span className="font-semibold">Child(ren):</span>
              <span>{proposalDetails?.itinerary?.child}</span>
              <span className="font-semibold">Start Date:</span>
              <span>{formatDate(proposalDetails?.itinerary?.startDate)}</span>
              <span className="font-semibold">End Date:</span>
              <span>{formatDate(proposalDetails?.itinerary?.endDate)}</span>
            </div>
          </div>

          <div className="flex flex-col gap-[30px] min-w-0">
            <h1 className="bg-[#E9F7EF] px-4 py-2 rounded font-semibold text-[18px] text-green-700">
              Total Package Price:{" "}
              {proposalDetails?.itinerary?.priceDetails?.totalPrice} INR
            </h1>
            <div className="flex flex-col gap-[20px] min-w-0">
              <h1 className="font-outfit font-semibold text-[30px] text-text-primary">
                Itinerary Details
              </h1>

              {Object.keys(dayWiseBuildItems).length > 0 ? (
                Object?.entries(dayWiseBuildItems)?.map(
                  ([dayLabel, items], dayIdx) => (
                    <div className="flex flex-col gap-[5px] min-w-0" key={dayLabel}>
                      <h1 className="text-lg font-semibold">
                        Day {dayIdx + 1} - {dayLabel}
                      </h1>
                      <TableLayout columns={tbColumns}>
                        {items.map((row, idx) => (
                          <tr
                            onClick={() =>
                              navigate(`/itinerary-build/${row._id}`)
                            }
                            key={row._id || row.id || row.name || idx}
                            className="h-[30px] rounded-lg"
                          >
                            {tbColumns.map((col) => (
                              <td
                                key={col.key}
                                className="text-sm text-text-primary align-top capitalize"
                              >
                                {col.key === "name"
                                  ? `${row.firstName || ""} ${
                                      row.lastName || row.name || ""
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
                  )
                )
              ) : (
                <h1>No Record Found</h1>
              )}
            </div>
          </div>

          <div className="flex justify-center w-full gap-[10px] min-w-0">
            <Button
              onClick={() => setShareItinerary(true)}
              className="bg-primary text-center text-white !w-[50%] justify-center"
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
        className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[59px] min-w-0"
      >
        <div className="flex flex-row justify-between items-center min-w-0">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Itinerary Setup
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full min-w-0">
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

          <span className="w-full flex flex-row gap-[22px] min-w-0">
            <InputBox
              label="Start Date*"
              id="startDate"
              max={watch("endDate")}
              register={register}
              type="date"
              placeholder=""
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
              placeholder="19-12-2025"
              className="w-full"
              bg="bg-white"
              required
            />
          </span>

          <span className="w-full flex flex-row gap-[22px] min-w-0">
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
          </span>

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
            type="text"
            placeholder="City"
            className="w-full"
            bg="bg-white"
            required
          />
        </div>

        <div className="flex justify-end w-full gap-[10px] min-w-0">
          <Button
            onClick={onChange}
            className="border-1 border-border-color !w-[50%] justify-center"
          >
            Cancel
          </Button>
          <Button
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-center text-white !w-[50%] justify-center"
          >
            Save
          </Button>
        </div>
      </form>
    </ModalContainer>
  );
};

export default ProposalsSection;
