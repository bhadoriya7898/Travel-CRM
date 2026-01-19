import { useEffect, useState } from "react";
import Button from "../../components/ui/Button";
import {
  EditTeamMember,
  InviteTeamMember,
} from "../../components/SettingsComponents/TeamMemberComponent";
import TableLayout from "../../layout/TableLayout";
import { RiEditLine } from "react-icons/ri";
import axiosInstance from "../../utils/axiosInstance";
import { useNavigate } from "react-router-dom";
import BranchSelector from "../../components/ui/BranchSelector";
import usePagination from "../../hooks/usePagination";
import { TablePagination } from "../../components/majorComponent/Pagination";

const TeamManagement = () => {
  const navigate = useNavigate();
  const [inviteTeamMember, setInviteTeamMember] = useState(false);
  const [editTeamMember, setEditTeamMember] = useState(false);

  const [selectedBranch, setSelectedBranch] = useState();
  const [selectedTeamMember, setSelectedTeamMember] = useState(false);
  const [teamMembers, setTeamMembers] = useState([]);
  const [filteredBraches, setFilteredBraches] = useState([]);

  const [tree, setTree] = useState([]);
  const fetchTeamMembers = async () => {
    try {
      const res = await axiosInstance.get("/users/get");
      console.log(res.data.users);
      setTeamMembers(res.data.users);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const fetchTree = async () => {
    try {
      const res = await axiosInstance.get("/roles/tree");
      setTree(res.data.treeData);
    } catch (error) {
      console.log(error);
    }
  };

  const filterByBranch = () => {
    let filtered = teamMembers;

    // Filter by branch if selected
    if (selectedBranch?._id) {
      filtered = filtered.filter(
        ({ branch }) =>
          branch?._id?.toString() === selectedBranch._id?.toString()
      );
    }

    setFilteredBraches(filtered);
  };

  useEffect(() => {
    fetchTeamMembers();
    fetchTree();
  }, []);

  useEffect(() => {
    filterByBranch();
  }, [teamMembers, selectedBranch]);

  const tbColumns = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "userType", label: "Role" },
    { key: "status", label: "Status" },
    { key: "branch", label: "Branch" },
    { key: "setTarget", label: "Set Target" },
    { key: "Edit", label: "Edit" },
  ];

  const { currentPage, totalPages, currentData, goToPage } = usePagination(
    filteredBraches,
    10
  );

  return (
    <>
      <div className="flex flex-wrap w-full justify-between items-center mb-4 gap-[20px]">
        <h1 className="font-outfit font-semibold text-[24px] text-text-primary">
          Team - People within your organisation
        </h1>

        <div className="flex  items-center gap-2 ">
          {/* {user.userType === "admin" && ( */}

          <BranchSelector
            className="!w-[200px]"
            setSelectedBranch={setSelectedBranch}
            selectedBranch={selectedBranch}
          />

          <Button
            onClick={() => setInviteTeamMember(true)}
            className="bg-primary text-white"
          >
            Invite Team Member
          </Button>
        </div>
        {/* )} */}
      </div>

      <TableLayout columns={tbColumns}>
        {currentData?.map((row) => (
          <tr key={row.id} className="h-[30px]  rounded-lg capitalize">
            {tbColumns.map((col) => (
              <td key={col.key} className="text-sm text-text-primary align-top">
                {col.key === "name" ? (
                  `${row.firstName} ${row.lastName}`
                ) : col.key === "userType" ? (
                  `${row.userType} (${row?.role?.name})`
                ) : col.key === "status" ? (
                  <Button
                    className={`!py-[5px] ${
                      row.status === "active"
                        ? "bg-primary text-white"
                        : "bg-primary/50 text-white"
                    }`}
                  >
                    {row.status}
                  </Button>
                ) : col.key === "setTarget" ? (
                  <Button
                    onClick={() => navigate(`sales-target/${row?._id}`)}
                    className="bg-primary/50 font-medium font-outfit text-[17px] !min-w-[75px]"
                  >
                    Set Target
                  </Button>
                ) : col.key === "Edit" ? (
                  <Button
                    className="bg-white"
                    onClick={() => {
                      setSelectedTeamMember(row);
                      setEditTeamMember(true);
                    }}
                  >
                    <RiEditLine />
                  </Button>
                ) : col.key === "branch" ? (
                  <span>{row?.branch?.name}</span>
                ) : (
                  row[col.key]
                )}
              </td>
            ))}
          </tr>
        ))}
      </TableLayout>

      {inviteTeamMember && (
        <InviteTeamMember
          onChange={() => setInviteTeamMember(false)}
          reFetchData={fetchTeamMembers}
          rolesTree={tree}
        />
      )}
      {editTeamMember && (
        <EditTeamMember
          onChange={() => setEditTeamMember(false)}
          defaultData={selectedTeamMember}
          reFetchData={fetchTeamMembers}
        />
      )}
      <TablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        totalRecords={filteredBraches?.length}
      />
    </>
  );
};

export default TeamManagement;
