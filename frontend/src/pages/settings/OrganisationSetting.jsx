import { useEffect, useState } from "react";
import Button from "../../components/ui/Button";
import { EditOrganisation } from "../../components/SettingsComponents/OrganisationSettingComponent";
import axiosInstance from "../../utils/axiosInstance";
import BranchSelector from "../../components/ui/BranchSelector";
import { useSelector } from "react-redux";

// organisation-settings
const OrganisationSetting = () => {
  const [loading, setLoading] = useState(true);
  const [selectedBranch, setSelectedBranch] = useState();
  const [editOrganisation, setEditOrganisation] = useState(false);
  const [organisationDetails, setOrganisationDetails] = useState(null);
  const [organisation, setOrganisation] = useState(null);
  const { user } = useSelector((state) => state.auth);

  const fetchOrganizationDetails = async () => {
    try {
      const res = await axiosInstance.get("/organisation-settings/get");
      setOrganisationDetails(res.data.organisationSettings);
      console.log(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchOrganizationDetails();
  }, []);

  useEffect(() => {
    if (organisationDetails && organisationDetails.length > 0) {
      const org =
        organisationDetails.length === 1
          ? organisationDetails[0]
          : organisationDetails.find(
              ({ branch }) => branch?._id === selectedBranch?._id
            );
      setOrganisation(org);
    }
  }, [organisationDetails, selectedBranch]);

  if (loading) {
    return <p>Loding</p>;
  }

  return (
    <>
      <div className="flex w-full justify-between items-center flex-wrap mb-4 gap-[20px]">
        <h1 className="font-outfit font-semibold text-[24px] text-text-primary">
          Organisation Settings
        </h1>

        <span className="flex flex-row gap-3 flex-wrap">
          {user.userType === "admin" && (
            <div className="flex  items-center gap-2 ">
              <BranchSelector
                className="!w-[200px]"
                setSelectedBranch={setSelectedBranch}
                selectedBranch={selectedBranch}
              />
            </div>
          )}
          <Button
            onClick={() => setEditOrganisation(true)}
            className="bg-primary text-white"
          >
            Edit Setting
          </Button>
        </span>
      </div>
      {organisation && (
        <div className="flex flex-col gap-[15px] flex-wrap w-full">
          <span className="w-full flex flex-row justify-between p-[10px] text-[18px] font-outfit flex-wrap">
            <h1 className="font-semibold text-text-secondary">
              Organisation Name :
            </h1>
            <h1 className="font-normal text-text-primary">
              {organisation?.name || ""}
            </h1>
          </span>
          <span className="w-full flex flex-row justify-between p-[10px] text-[18px] font-outfit flex-wrap">
            <h1 className="font-semibold text-text-secondary">
              Email (Invoicing use) :
            </h1>
            <h1 className="font-normal text-text-primary text-wrap ">
              {organisation?.email || ""}
            </h1>
          </span>
          <span className="w-full flex flex-row justify-between p-[10px] text-[18px] font-outfit flex-wrap">
            <h1 className="font-semibold text-text-secondary">
              Phone (Invoicing use) :
            </h1>
            <h1 className="font-normal text-text-primary">
              {organisation?.mobile || ""}
            </h1>
          </span>
          <span className="w-full flex flex-row justify-between p-[10px] text-[18px] font-outfit flex-wrap">
            <h1 className="font-semibold text-text-secondary">Address :</h1>
            <h1 className="font-normal text-text-primary">
              {organisation?.address || ""}
            </h1>
          </span>
          <span className="w-full flex flex-row justify-between p-[10px] text-[18px] font-outfit flex-wrap">
            <h1 className="font-semibold text-text-secondary">GSTN :</h1>
            <h1 className="font-normal text-text-primary">
              {organisation?.gstn || ""}
            </h1>
          </span>
          <span className="w-full flex flex-row justify-between p-[10px] text-[18px] font-outfit flex-wrap">
            <h1 className="font-semibold text-text-secondary">State :</h1>
            <h1 className="font-normal text-text-primary">
              {organisation?.state || ""}
            </h1>
          </span>
          <span className="w-full flex flex-row justify-between p-[10px] text-[18px] font-outfit flex-wrap">
            <h1 className="font-semibold text-text-secondary">Country</h1>
            <h1 className="font-normal text-text-primary">
              {organisation?.country || ""}
            </h1>
          </span>
        </div>
      )}

      {editOrganisation && (
        <EditOrganisation
          data={organisation}
          onChange={() => setEditOrganisation(false)}
          fetchOrganizationDetails={fetchOrganizationDetails}
        />
      )}
    </>
  );
};

export default OrganisationSetting;
