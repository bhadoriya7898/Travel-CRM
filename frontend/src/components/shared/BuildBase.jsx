/* eslint-disable no-unused-vars */
import { useEffect, useRef, useState } from "react";
import { MdKeyboardArrowRight } from "react-icons/md";
import { RiEdit2Line } from "react-icons/ri";
import { toast } from "react-toastify";
import defaultCoverImage from "../../assets/images/defaultCoverImage.png";
import {
  AccommodationForm,
  ActivityForm,
  FlightForm,
  InsuranceVisaForm,
  TransportationForm,
} from "../../components/subComponents/ItineraryBuildForms/FormComponents/index.js";
import Button from "../../components/ui/Button.jsx";
import ImageUploader from "../../components/minorComponent/ImageUploader.jsx";
// Removed unused import: ModalContainer
import {
  daysFromDate,
  fomatedDateWithWeekDay,
  getDateRange,
} from "../../utils/daysFromDate.js";
import { dayItineraryUtils } from "../../utils/Itinerary.js";
import axiosInstance from "../../utils/axiosInstance.js";
import DayWiseBuildItems from "./DayWiseBuildItems.jsx";
import PackageTerms from "./PackageTerms.jsx";
import DayAndDescriptionModal from "./DayAndDescriptionModal.jsx";

const BuildBase = ({
  dataId,
  queryId,
  services,
  fetchData,
  postPackageTermsUpdate,
  postImageUpload,
  postCoverImageUpload,
  postDayInfoUpdate,
  EditComponent,
}) => {
  const [packageTerms, setPackageTerms] = useState([]);
  const [activeTab, setActiveTab] = useState(1);
  const [itineraryDetails, setItineraryDetails] = useState(null);
  const [datesRange, setDatesRange] = useState([]);
  const [selectedDay, setSelectedDay] = useState(1);
  const [selectedDate, setSelectedDate] = useState();
  const [destinations, setDestinations] = useState([]);
  const [packageTermsDiv, setPackageTermsDiv] = useState(false);
  const [editItinerary, setEditItinerary] = useState(false);
  const [selectedItinerary, setSelectedItinerary] = useState(null);
  const [dayWiseBuildItems, setDayWiseBuildItems] = useState({});
  const [suppliers, setSuppliers] = useState([]);
  const [coverImageUploader, setCoverImageUploader] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [dayTitle, setDayTitle] = useState("");
  const [dayDescription, setDayDescription] = useState("");
  const [imageUploader, setImageUploader] = useState({
    isOpen: false,
    category: "",
    _id: "",
    buildId: "",
  });

  const dayRefs = useRef([]);

  const normalizeDate = (date) => new Date(date).toISOString().split("T")[0];

  const fomateDayWiseBuildItems = (build) => {
    if (!Array.isArray(build)) return;
    const result = {};
    build.forEach((dayBlock) => {
      const { day, ...categories } = dayBlock;
      const formattedDay = normalizeDate(day);
      if (!result[formattedDay]) result[formattedDay] = [];
      Object.keys(categories).forEach((key) => {
        if (Array.isArray(categories[key])) {
          categories[key].forEach((item) => {
            result[formattedDay].push({
              service: key,
              ...item,
              day,
            });
          });
        }
      });
    });
    console.log(result);
    setDayWiseBuildItems(result);
  };

  const fetchItinerary = async () => {
    try {
      const res = await fetchData(dataId, queryId);
      const itinerary = res?.itinerary || res?.proposal?.itinerary || res;
      setItineraryDetails(itinerary);
      fomateDayWiseBuildItems(itinerary?.build || []);

      const dates = getDateRange(itinerary.startDate, itinerary.endDate);
      setDatesRange(dates);

      setSelectedDate((cur) => {
        const normCur = cur ? normalizeDate(cur) : null;
        const validDates = dates.map(normalizeDate);
        if (!normCur || !validDates.includes(normCur)) {
          return normalizeDate(dates[0]);
        }
        return normCur;
      });

      setSelectedDay((prev) => (prev !== 1 ? prev : 1));

      setDestinations(
        itinerary?.destinations?.map((d) => ({ label: d, value: d })) || []
      );
    } catch (e) {
      toast.error("Failed to fetch data");
      console.error(e);
    }
  };

  const onCloseImageUploader = () => {
    setImageUploader({
      _id: null,
      buildId: null,
      category: null,
      isOpen: false,
    });
  };

  const onNext = () => setActiveTab(activeTab + 1);

  const daySwitch = (index, date) => {
    setSelectedDay(index + 1);
    setSelectedDate(normalizeDate(date));
    dayRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  const handleImageUpload = async (data) => {
    const payload = {
      image: data?.image,
      category: imageUploader.category,
      _id: imageUploader._id,
    };

    try {
      const { data } = await postImageUpload(
        payload,
        queryId,
        dataId,
        imageUploader.buildId
      );
      if (!data.success) {
        toast.error("Image updation failed !");
        return;
      }
      toast.success(data.message);
      onCloseImageUploader();
      await fetchItinerary();
    } catch (error) {
      toast.error("Image upload failed");
      console.error(error);
    }
  };

  const handleCoverImageUpload = async (data) => {
    const payload = {
      image: data?.image,
      _id: dataId,
    };

    try {
      const res = await postCoverImageUpload(payload, queryId, dataId);
      toast.success(res.data.message);
      setCoverImageUploader(false);
      await fetchItinerary();
    } catch (error) {
      toast.error("Cover image upload failed");
      console.error(error);
    }
  };

  const updatePackageTerms = async (data) => {
    const payload = {
      packageTerms: [
        {
          title: "inclusionAndExclusion",
          description: data.packageTerms.inclusionAndExclusion,
        },
        {
          title: "bankInformation",
          description: data.packageTerms.paymentPolicy,
        },
        {
          title: "importantTipsDescription",
          description: data.packageTerms.importantTips,
        },
        {
          title: "packageTermsConditions",
          description: data.packageTerms.termsAndConditons,
        },
      ],
      _id: dataId,
    };
    try {
      await postPackageTermsUpdate(payload, queryId, dataId);
      toast.success("Package terms updated");
    } catch (error) {
      toast.error("Failed to update package terms");
      console.error(error);
    }
  };

  // Note: Modified to accept data from the modal form directly
  const saveDayInfo = async (formData) => {
    try {
      const payload = {
        day: selectedDate,
        title: formData.title,
        description: formData.description,
      };
      const { data } = await postDayInfoUpdate(payload, queryId, dataId);
      if (data.success) {
        await fetchItinerary();
        toast.success(data.message);
      }
    } catch (error) {
      setIsModalOpen(false);
      toast.error(error?.response?.data?.message || "Failed to add day info");
    }
  };

  const openDayInfoModal = () => {
    // Logic to find if day info already exists to pre-fill the modal
    const dayData =
      itineraryDetails?.build?.find(
        (b) => normalizeDate(b.day) === selectedDate
      ) || {};

    setDayTitle(dayData.title || "");
    setDayDescription(dayData.description || "");
    setIsModalOpen(true);
  };

  useEffect(() => {
    if (itineraryDetails && itineraryDetails.branch) {
      const fetchSupplierDetails = async () => {
        try {
          const res = await axiosInstance.get(
            `admin-settings/supplier/get/${itineraryDetails?.branch}`
          );
          setSuppliers(res.data.suppliers);
        } catch (error) {
          console.error("Error fetching users:", error);
        }
      };
      fetchSupplierDetails();
    }
  }, [itineraryDetails]);

  useEffect(() => {
    const fetchDefaultSettingDetails = async () => {
      try {
        const res = await axiosInstance.get("/default-settings/get");
        const defaultSettings = res.data.defaultSettings.find(
          ({ branch }) => branch?._id == itineraryDetails?.branch
        );
        setPackageTerms((prev) =>
          prev.concat([
            {
              title: "Bank Information",
              description: defaultSettings?.bankInformation,
              id: "packageTerms.paymentPolicy",
            },
            {
              title: "Package Terms & Conditions",
              description: defaultSettings?.packageTermsConditions,
              id: "packageTerms.termsAndConditons",
            },
          ])
        );
      } catch (error) {
        console.error(error);
      }
    };

    const fetchInclusionDetails = async () => {
      try {
        const res = await axiosInstance.get("/inclusion-exclusion/get");

        const incluAndExclue = res.data.inclusionExclusions.find(
          ({ branch }) => branch?._id == itineraryDetails?.branch
        );

        setPackageTerms((prev) =>
          prev.concat([
            {
              title: "Important Tips",
              description: incluAndExclue?.importantTipsDescription,
              id: "packageTerms.importantTips",
            },
            {
              title: "Inclusion & Exclusion",
              description: `<div>${incluAndExclue?.inclusionDescription} ${incluAndExclue?.exlusionDescription}</div>`,
              id: "packageTerms.inclusionAndExclusion",
            },
          ])
        );
      } catch (error) {
        console.error(error);
      }
    };

    const executeAll = async () => {
      await fetchDefaultSettingDetails();
      await fetchInclusionDetails();
    };

    if (itineraryDetails?.branch) {
      executeAll();
    }
  }, [itineraryDetails]);

  useEffect(() => {
    if (dataId) {
      fetchItinerary();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataId, queryId]);

  return (
    <>
      {/* Header and Cover Image */}
      <div className="flex flex-col rounded-2xl gap-4 p-4 sm:p-6 border-1 border-border-color text-text-primary w-full bg-white min-w-0">
        <h1 className="font-outfit font-medium text-xl sm:text-2xl lg:text-3xl text-text-primary">
          Itineraries Build
        </h1>

        <div className="flex flex-col gap-6 w-full min-w-0">
          <div className="w-full flex flex-col gap-4 min-w-0">
            <div className="h-40 sm:h-56 lg:h-64 w-full min-w-0">
              <img
                className="w-full h-full object-cover rounded-2xl"
                src={itineraryDetails?.coverImage || defaultCoverImage}
                alt="banner"
              />
            </div>
            <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 font-outfit font-semibold text-lg sm:text-xl lg:text-2xl text-text-primary min-w-0">
              <h1>
                {itineraryDetails?.itineraryName} (
                {daysFromDate(
                  itineraryDetails?.startDate,
                  itineraryDetails?.endDate
                )}
                Days &{" "}
                {daysFromDate(
                  itineraryDetails?.startDate,
                  itineraryDetails?.endDate
                ) - 1}{" "}
                Nights)
              </h1>
              <Button
                onClick={() => setCoverImageUploader(true)}
                className="w-full sm:w-auto bg-primary text-white justify-center"
              >
                <RiEdit2Line className="shrink-0" /> Edit
              </Button>
            </div>
          </div>

          {/* Day Tabs */}
          <div className="flex flex-row gap-4 overflow-x-auto scrollbar-thin whitespace-nowrap w-full py-2 max-w-full min-w-0">
            {datesRange?.map((date, index) => (
              <div
                key={index}
                ref={(el) => (dayRefs.current[index] = el)}
                onClick={() => daySwitch(index, date)}
                className={`min-w-[200px] sm:min-w-[240px] flex flex-col flex-wrap rounded-xl p-4 gap-3 cursor-pointer ${index + 1 === selectedDay
                    ? "bg-primary text-white"
                    : "bg-secondery"
                  }`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex flex-row justify-between items-center min-w-0">
                    <div className="flex flex-row gap-3 items-center min-w-0">
                      <div className="h-[27px] w-[27px] rounded-full text-center bg-white text-text-primary">
                        {index + 1}
                      </div>
                      <h1>{fomatedDateWithWeekDay(date)}</h1>
                    </div>
                    <span>
                      <MdKeyboardArrowRight />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Day Itinerary Items */}
          <div className="flex flex-col gap-4 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 min-w-0">
              <Button className="text-primary w-fit justify-center">Day {selectedDay}</Button>
              <h1 className="font-medium text-base">{selectedDate}</h1>
              <Button
                onClick={openDayInfoModal}
                className="w-full sm:w-auto bg-primary text-white justify-center"
              >
                Edit Day Title & Description
              </Button>
            </div>

            <div className="flex flex-col gap-4 max-h-[300px] sm:max-h-[400px] overflow-y-auto min-w-0">
              <DayWiseBuildItems
                dayWiseBuildItems={dayWiseBuildItems}
                selectedDate={selectedDate}
                setEditItinerary={setEditItinerary}
                setImageUploader={setImageUploader}
                setSelectedItinerary={setSelectedItinerary}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Package Terms Section */}
      <div className="flex flex-col items-center w-full bg-white rounded-2xl p-4 sm:p-6 mt-4 min-w-0">
        <PackageTerms
          packageTerms={packageTerms}
          packageTermsDiv={packageTermsDiv}
          setPackageTermsDiv={setPackageTermsDiv}
          updatePackageTerms={updatePackageTerms}
        />
      </div>

      {/* Build Forms Section */}
      <div className="flex flex-col rounded-2xl gap-6 p-4 sm:p-6 border-1 border-border-color text-text-primary bg-white mt-4 min-w-0">
        <div className="flex flex-col gap-6 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 min-w-0">
            <h1 className="font-outfit font-medium text-xl sm:text-2xl text-text-primary">
              Day Itinerary
            </h1>
          </div>

          <div className="flex gap-2 overflow-x-auto p-2 scrollbar-thin whitespace-nowrap min-w-0">
            {dayItineraryUtils.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex-shrink-0 inline-flex gap-2 rounded-xl px-3 py-2 text-sm sm:text-base font-outfit font-medium items-center cursor-pointer transition-all ${activeTab === item.id
                    ? "bg-primary text-white"
                    : "bg-primary/20 text-primary"
                  }`}
              >
                <item.icon className="w-[18px] h-[18px] shrink-0" />
                {activeTab === item.id ? item.label : item.label2}
              </div>
            ))}
          </div>
        </div>

        {/* Forms */}
        {activeTab === 1 && (
          <AccommodationForm
            onSave={onNext}
            onSubmitSuccess={() => fetchItinerary()}
            postAccommodation={services.postAccommodation}
            destinations={destinations}
            day={selectedDay}
            itinerariesDetails={itineraryDetails}
            selectedDate={selectedDate}
            branch={itineraryDetails?.branch}
            suppliers={suppliers}
          />
        )}
        {activeTab === 2 && (
          <ActivityForm
            onSave={onNext}
            onSubmitSuccess={() => fetchItinerary()}
            destinations={destinations}
            postActivity={services.postActivity}
            day={selectedDay}
            itinerariesDetails={itineraryDetails}
            selectedDate={selectedDate}
            branch={itineraryDetails?.branch}
            suppliers={suppliers}
          />
        )}
        {activeTab === 3 && (
          <TransportationForm
            onSave={onNext}
            destinations={destinations}
            onSubmitSuccess={() => fetchItinerary()}
            postTransport={services.postTransport}
            day={selectedDay}
            branch={itineraryDetails?.branch}
            itinerariesDetails={itineraryDetails}
            selectedDate={selectedDate}
            suppliers={suppliers}
          />
        )}
        {activeTab === 4 && (
          <InsuranceVisaForm
            onSave={onNext}
            destinations={destinations}
            onSubmitSuccess={() => fetchItinerary()}
            day={selectedDay}
            postInsurance={services.postInsurance}
            itinerariesDetails={itineraryDetails}
            selectedDate={selectedDate}
            branch={itineraryDetails?.branch}
            suppliers={suppliers}
          />
        )}
        {activeTab === 5 && (
          <FlightForm
            day={selectedDay}
            onSubmitSuccess={() => fetchItinerary()}
            destinations={destinations}
            postFlight={services.postFlight}
            itinerariesDetails={itineraryDetails}
            selectedDate={selectedDate}
            branch={itineraryDetails?.branch}
            suppliers={suppliers}
          />
        )}
      </div>

      {/* Edit Itinerary Modal */}
      {editItinerary && (
        <EditComponent
          onClose={() => setEditItinerary(!editItinerary)}
          destinations={destinations}
          services={{
            updateAccommodation: services.updateAccommodation,
            updateActivity: services.updateActivity,
            updateTransport: services.updateTransport,
            updateInsurance: services.updateInsurance,
            updateFlight: services.updateFlight,
          }}
          selectedDate={selectedDate}
          branch={itineraryDetails?.branch}
          defaultData={selectedItinerary}
          itineraryDetails={itineraryDetails}
          fetchItinerary={fetchItinerary}
        />
      )}

      {/* Image Upload Modals */}
      {imageUploader.isOpen && (
        <ImageUploader
          onClose={() => setImageUploader({ ...imageUploader, isOpen: false })}
          onSubmit={handleImageUpload}
        />
      )}
      {coverImageUploader && (
        <ImageUploader
          onClose={() => setCoverImageUploader(false)}
          onSubmit={handleCoverImageUpload}
        />
      )}

      {/* Day Title/Description Modal */}
      <DayAndDescriptionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={saveDayInfo}
        dayTitle={dayTitle}
        dayDescription={dayDescription}
      />
    </>
  );
};

export default BuildBase;
