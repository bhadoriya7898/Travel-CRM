// import React, { useEffect } from "react";

// const ModalContainer = ({ children ,id="",className=""}) => {

//     useEffect(() => {
//         // Hide the scrollbar and prevent background scrolling
//         document.body.style.overflow = 'hidden';
//         return () => {
//             // Restore scrolling when modal unmounts
//             document.body.style.overflow = '';
//         };
//     }, []);

//     return (
//         <div id={id} className={`fixed   inset-0 flex justify-center items-start flex-wrap backdrop-blur-[8px] bg-black/50 z-[99] overflow-y-auto py-[80px] px-[10px] ${className} `}>
//             {children}
//         </div >
//     );
// }

// export default ModalContainer

import { useEffect } from "react";
import { createPortal } from "react-dom";

const ModalContainer = ({ children, id = "", className = "" }) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return createPortal(
    <div
      id={id}
      className={`fixed inset-0 flex justify-center items-start flex-wrap
      backdrop-blur-[8px] bg-black/50 !z-[99999] overflow-y-auto py-[80px] px-[10px] ${className}`}
    >
      {children}
    </div>,
    document.body // ✅ portal target
  );
};

export default ModalContainer;
