export const generateTree = (branches, roles, currentUser) => {
  const getId = (obj) => obj?.toString();
  const rolesMap = {};
  roles.forEach((role) => {
    rolesMap[getId(role._id)] = role;
  });

  function getSubRoles(parentId, branchId, visited = new Set()) {
    if (visited.has(parentId)) {
      return [];
    }
    visited.add(parentId);

    return roles
      .filter(
        (role) =>
          role.parent &&
          getId(role.parent) === parentId &&
          getId(role.branch) === branchId
      )
      .map((role) => ({
        id: getId(role._id),
        name: role.name,
        children: getSubRoles(getId(role._id), branchId, new Set(visited)), // Pass a copy
      }));
  }

  const adminRole = roles.find((role) => role.name === "Admin") || { _id: "admin_virtual_id", name: "Admin" };

  let treeData = [];
  if (currentUser?.userType === "admin") {
    treeData = [
      {
        id: getId(adminRole._id),
        name: adminRole.name,
        children: branches.map((branch) => {
          const managerRole = roles.find((role) => {
            const nameFound = role.name.trim().toLowerCase() === "manager";
            const branchFound = getId(role?.branch) === getId(branch?._id);
            return nameFound && branchFound;
          });
          return {
            id: getId(branch._id),
            name: branch.name,
            destination: branch.destination,
            children: managerRole
              ? [
                  {
                    id: getId(managerRole._id),
                    name: managerRole.name,
                    children: getSubRoles(
                      getId(managerRole._id),
                      getId(branch._id)
                    ),
                  },
                ]
              : [],
          };
        }),
      },
    ];
  } else if (currentUser?.userType === "manager") {
    const managerBranch = branches.find(
      (branch) => getId(branch._id) === getId(currentUser.branch)
    );
    if (managerBranch) {
      const managerRole = roles.find(
        (role) =>
          role.name === "Manager" &&
          getId(role.branch) === getId(managerBranch._id)
      );
      treeData = [
        {
          id: getId(adminRole._id),
          name: adminRole.name,
          children: [
            {
              id: getId(managerBranch._id),
              name: managerBranch.name,
              destination: managerBranch.destination,
              children: managerRole
                ? [
                    {
                      id: getId(managerRole._id),
                      name: managerRole.name,
                      children: getSubRoles(
                        getId(managerRole._id),
                        getId(managerBranch._id)
                      ),
                    },
                  ]
                : [],
            },
          ],
        },
      ];
    }
  }
  return treeData;
};
