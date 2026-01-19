// import React, { useEffect, useRef } from "react";

import { useEffect, useRef } from "react";

// const OverlayContainer = ({ children, onClose, className = "", style = {} }) => {
//   const containerRef = useRef();

//   const handleClickOutside = (event) => {
//     if (containerRef.current && !containerRef.current.contains(event.target)) {
//       onClose?.();
//     }
//   };

//   useEffect(() => {
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   return (
//     <div
//       ref={containerRef}
//       className={className}
//       style={style}
//     >
//       {children}
//     </div>
//   );
// };

// export default OverlayContainer;

const OverlayContainer = ({ children, onClose, className = "" }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        onClose?.();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {children}
    </div>
  );
};

export default OverlayContainer;
