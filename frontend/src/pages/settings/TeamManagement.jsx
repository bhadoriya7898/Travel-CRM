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
  const [selectedTeamMember, setSelectedTeamMember] = useState(null);
  const [teamMembers, setTeamMembers] = useState([]);
  const [filteredBranches, setFilteredBranches] = useState([]);
  const [tree, setTree] = useState([]);

  const fetchTeamMembers = async () => {
    try {
      const res = await axiosInstance.get("/users/get");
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

    if (selectedBranch?._id) {
      filtered = filtered.filter(
        ({ branch }) =>
          branch?._id?.toString() === selectedBranch._id?.toString()
      );
    }

    setFilteredBranches(filtered);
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

  const { currentPage, totalPages, currentData, goToPage } =
    usePagination(filteredBranches, 10);

  return (
    <div className="w-full flex flex-col gap-6">

      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

        <h1 className="font-outfit font-semibold text-xl lg:text-2xl text-text-primary">
          Team - People within your organisation
        </h1>

        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">

          <BranchSelector
            className="w-full sm:w-[200px]"
            setSelectedBranch={setSelectedBranch}
            selectedBranch={selectedBranch}
          />

          <Button
            onClick={() => setInviteTeamMember(true)}
            className="bg-primary text-white w-full sm:w-auto"
          >
            Invite Team Member
          </Button>

        </div>
      </div>

      {/* Table Section */}
      <div className="w-full min-w-0">
        <TableLayout columns={tbColumns}>
          {currentData?.map((row) => (
            <tr key={row._id} className="capitalize">
              {tbColumns.map((col) => (
                <td
                  key={col.key}
                  className="text-sm text-text-primary align-top whitespace-nowrap"
                >
                  {col.key === "name"
                    ? `${row.firstName} ${row.lastName}`
                    : col.key === "userType"
                      ? `${row.userType} (${row?.role?.name || "-"})`
                      : col.key === "status"
                        ? (
                          <Button
                            className={`!py-[5px] ${row.status === "active"
                                ? "bg-primary text-white"
                                : "bg-primary/50 text-white"
                              }`}
                          >
                            {row.status}
                          </Button>
                        )
                        : col.key === "setTarget"
                          ? (
                            <Button
                              onClick={() =>
                                navigate(`sales-target/${row?._id}`)
                              }
                              className="bg-primary/50 text-sm"
                            >
                              Set Target
                            </Button>
                          )
                          : col.key === "Edit"
                            ? (
                              <Button
                                className="bg-white"
                                onClick={() => {
                                  setSelectedTeamMember(row);
                                  setEditTeamMember(true);
                                }}
                              >
                                <RiEditLine />
                              </Button>
                            )
                            : col.key === "branch"
                              ? row?.branch?.name
                              : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </TableLayout>
      </div>

      {/* Pagination */}
      <div className="w-full">
        <TablePagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={goToPage}
          totalRecords={filteredBranches?.length}
        />
      </div>

      {/* Modals */}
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
    </div>
  );
};

export default TeamManagement;