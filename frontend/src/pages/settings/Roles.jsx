import { useEffect, useState } from "react";
import { Tree, TreeNode } from "react-organizational-chart";
import { AiOutlineEdit } from "react-icons/ai";
import { useSelector } from "react-redux";
import axiosInstance from "../../utils/axiosInstance.js";
import {
  AddRole,
  EditRole,
} from "../../components/SettingsComponents/RolesCompoents.jsx";
import Button from "../../components/ui/Button.jsx";
import { logo } from "../../assets/images/index.js";

const TreeStructure = () => {
  const { user: currentUser } = useSelector((state) => state.auth);
  const [roles, setRoles] = useState([]);
  const [addRole, setAddRole] = useState(false);
  const [editRole, setEditRole] = useState(false);
  const [selectedRole, setSelectedRole] = useState({});
  const [tree, setTree] = useState([]);

  const fetchTree = async () => {
    try {
      const res = await axiosInstance.get("/roles/tree");
      setTree(res.data.treeData);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchRoles = async () => {
    const res = await axiosInstance.get("/roles/get");
    setRoles(res.data.roles);
  };

  useEffect(() => {
    fetchTree();
  }, []);

  useEffect(() => {
    fetchRoles();
  }, []);

  const handleEdit = (node) => {
    setSelectedRole(node);
    setEditRole(true);
  };

  const renderTreeNode = (node) => (
    <TreeNode
      key={node.id}
      label={
        <div
          className={`flex items-center justify-center px-4 py-2 ${
            node?.destination ? "bg-secondery rounded-[10px]" : ""
          } text-text-primary font-medium`}
        >
          <div>{node.name}</div>
          {node.name !== "Admin" && !node.destination && (
            <button
              onClick={() => handleEdit(node)}
              className="ml-2 px-1 py-1 text-sm bg-gray-300 text-gray-800 rounded hover:bg-gray-400 transition-colors duration-200 text-center"
            >
              <AiOutlineEdit />
            </button>
          )}
        </div>
      }
    >
      {node.children && node.children.map(renderTreeNode)}
    </TreeNode>
  );

  if (!Array.isArray(tree) || tree.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-500">
        {currentUser?.userType === "employee"
          ? "Employees do not have access to view the tree structure"
          : "No tree data available"}
      </div>
    );
  }

  return (
    //<div className="p-6 overflow-auto min-h-screen w-full ">

    <div className="flex w-full flex-col  gap-[35px] rounded-[20px] border-border-color p-[10px]">
      <div className="w-full flex justify-end my-4">
        <Button
          className="bg-primary text-white"
          onClick={() => setAddRole(true)}
        >
          Add Role
        </Button>
      </div>
      <div className="max-w-full overflow-x-auto">
        <div className="max-w-[600px]">
          <Tree
            lineWidth="2px"
            lineColor="#6b7280"
            lineBorderRadius="0px"
            lineStyle="dotted"
            label={
              <div className="flex flex-col items-center px-6 rounded-lg text-text-primary font-semibold text-lg transition-colors duration-200">
                <Button className="!max-w-fit">
                  <img src={logo} alt="logo" />
                </Button>
                {tree[0].name}
              </div>
            }
          >
            {tree[0].children && tree[0].children.map(renderTreeNode)}
          </Tree>
          {addRole && (
            <AddRole
              onChange={() => setAddRole(false)}
              roles={roles}
              fetchTree={fetchTree}
              fetchRoles={fetchRoles}
            />
          )}
          {editRole && (
            <EditRole
              onChange={() => setEditRole(false)}
              roles={roles}
              fetchTree={fetchTree}
              data={selectedRole}
              fetchRoles={fetchRoles}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default TreeStructure;
