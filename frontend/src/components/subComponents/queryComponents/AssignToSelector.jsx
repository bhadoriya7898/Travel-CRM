// import { useEffect } from "react";
// import { useWatch } from "react-hook-form";
// import Selector from "../../ui/Selector";
// import axiosInstance from "../../../utils/axiosInstance";

// const AssignToSelector = ({
//   query,
//   rolesByBranch,
//   selectedBranch,
//   control,
//   setValue,
// }) => {
//   const assignToValue = useWatch({
//     control,
//     name: `assignTo_${query._id}`,
//     defaultValue: query?.assignTo?._id,
//   });

//   const updateAssignTo = async (queryId, roleId) => {
//     try {

//       const payload = { _id: queryId, assignTo: roleId };
//       const res = await axiosInstance.post("/update/assign-to", { payload });
//       console.log("AssignTo updated:", res.data);
//       return res.data;
//     } catch (err) {
//       console.error("Error updating assignTo:", err);
//       throw err;
//     }
//   };

//   useEffect(() => {
//     if (assignToValue && assignToValue !== query.assignTo?._id) {
//       updateAssignTo(query._id, assignToValue);

//     }
//   }, [assignToValue]);

//   return (
//     <Selector
//       control={control}
//       id={`assignTo_${query._id}`}
//       setValue={setValue}
//       defaultValue={query?.assignTo?._id}
//       options={rolesByBranch[selectedBranch?._id]?.map((role) => ({
//         label: role.name,
//         value: role._id,
//       }))}
//       className="!w-full"
//       required
//     />
//   );
// };

// export default AssignToSelector;

// import { useEffect, useRef } from "react";
// import { useWatch } from "react-hook-form";
// import Selector from "../../ui/Selector";
// import axiosInstance from "../../../utils/axiosInstance";

// const AssignToSelector = ({ query, rolesByBranch, selectedBranch, control, setValue }) => {
//   const assignToValue = useWatch({
//     control,
//     name: `assignTo_${query._id}`,
//     defaultValue: query?.assignTo?._id,
//   });

//   const initialRender = useRef(true); // ✅ track first render

//   const updateAssignTo = async (queryId, roleId) => {
//     try {
//       const payload = { _id: queryId, assignTo: roleId };
//       const res = await axiosInstance.post("/update/assign-to", { payload });
//       console.log("AssignTo updated:", res.data);
//       return res.data;
//     } catch (err) {
//       console.error("Error updating assignTo:", err);
//       throw err;
//     }
//   };

//   useEffect(() => {
//     // Skip the first render
//     if (initialRender.current) {
//       initialRender.current = false;
//       return;
//     }

//     // Only call API if value changed
//     if (assignToValue && assignToValue !== query.assignTo?._id) {
//       updateAssignTo(query._id, assignToValue);
//     }
//   }, [assignToValue]);

//   return (
//     <Selector
//       control={control}
//       id={`assignTo_${query._id}`}
//       setValue={setValue}
//       defaultValue={query?.assignTo?._id}
//       options={rolesByBranch[selectedBranch?._id]?.map((role) => ({
//         label: role.name,
//         value: role._id,
//       }))}
//       className="!w-full"
//       required
//     />
//   );
// };

// export default AssignToSelector;

import { useEffect, useRef, useState } from "react";
import { useWatch } from "react-hook-form";
import Selector from "../../ui/Selector";
import axiosInstance from "../../../utils/axiosInstance";

const AssignToSelector = ({
  query,
  rolesByBranch,
  selectedBranch,
  control,
  setValue,
}) => {
  const assignToValue = useWatch({
    control,
    name: `assignTo_${query._id}`,
    defaultValue: query?.assignTo?._id,
  });

  const [firstRender, setFirstRender] = useState(true);

  const prevValueRef = useRef(query?.assignTo?._id); // track previous value

  const updateAssignTo = async (queryId, roleId) => {
    try {
      const payload = { _id: queryId, assignTo: roleId };
      console.log(payload);
      const res = await axiosInstance.post("/query/update/assign-to", payload);
      if (res.data.success) {
        console.log("AssignTo updated:", res.data);
        prevValueRef.current = roleId;
        setValue(`assignTo_${queryId}`, roleId);
      }

      // return res.data;
    } catch (err) {
      console.error("Error updating assignTo:", err);
      throw err;
    }
  };

  useEffect(() => {
    // Only fire if value changed from previous

    if (
      !firstRender &&
      assignToValue &&
      assignToValue !== prevValueRef.current
    ) {
      updateAssignTo(query._id, assignToValue);
    }
  }, [assignToValue]);

  useEffect(() => {
    setFirstRender(false);
  }, []);

  return (
    <Selector
      control={control}
      id={`assignTo_${query._id}`}
      setValue={setValue}
      defaultValue={query?.assignTo?._id}
      options={rolesByBranch[selectedBranch?._id]?.map((role) => ({
        label: role.name,
        value: role._id,
      }))}
      className="!w-full"
      required
    />
  );
};

export default AssignToSelector;
