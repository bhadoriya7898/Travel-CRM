// import Button from "../ui/Button";

// const Pagination = ({
//   currentPage,
//   totalPages,
//   totalRecords,
//   onPageChange,
//   isTable = false,
// }) => {
//   if (totalRecords === 0) return null;

//   const getPageNumbers = () => {
//     const delta = 1;
//     const range = [];
//     const rangeWithDots = [];

//     for (let i = 1; i <= totalPages; i++) {
//       if (
//         i === 1 ||
//         i === totalPages ||
//         (i >= currentPage - delta && i <= currentPage + delta)
//       ) {
//         range.push(i);
//       }
//     }

//     let l;
//     for (let i of range) {
//       if (l) {
//         if (i - l === 2) {
//           rangeWithDots.push(l + 1);
//         } else if (i - l !== 1) {
//           rangeWithDots.push("...");
//         }
//       }
//       rangeWithDots.push(i);
//       l = i;
//     }

//     return rangeWithDots;
//   };

//   const pages = getPageNumbers();

//   return (
//     <div
//       className={`flex flex-row justify-between w-full items-center gap-[20px]
//         ${isTable ? "p-[10px]" : "p-[20px]"}
//         bg-white rounded-[20px] mt-[10px] border border-border-color flex-wrap`}
//     >
//       <Button className="whitespace-nowrap">
//         Total: <span className="font-semibold">{totalRecords}</span>
//       </Button>

//       <div className="flex justify-center items-center gap-2 flex-wrap">
//         {/* PREV BUTTON */}
//         <Button
//           onClick={() => onPageChange(currentPage - 1)}
//           disabled={currentPage === 1}
//           className="disabled:opacity-50 px-3 py-1"
//         >
//           Prev
//         </Button>

//         {/* PAGE NUMBERS */}
//         {pages.map((num, index) => {
//           if (num === "...") {
//             return (
//               <span key={`dots-${index}`} className="px-2 text-gray-500">
//                 ...
//               </span>
//             );
//           }
//           return (
//             <Button
//               key={num}
//               onClick={() => onPageChange(num)}
//               className={`min-w-[32px] h-[32px] flex items-center justify-center rounded px-2 ${
//                 num === currentPage
//                   ? "bg-primary text-white font-bold shadow-md"
//                   : "bg-gray-100 hover:bg-gray-200 text-text-secondary"
//               }`}
//             >
//               {num}
//             </Button>
//           );
//         })}

//         {/* NEXT BUTTON */}
//         <Button
//           onClick={() => onPageChange(currentPage + 1)}
//           disabled={currentPage === totalPages}
//           className="disabled:opacity-50 px-3 py-1"
//         >
//           Next
//         </Button>
//       </div>
//     </div>
//   );
// };

// export { Pagination, Pagination as TablePagination };

// components/majorComponent/Pagination.jsx
import Button from "../ui/Button";

const Pagination = ({
  currentPage,
  totalPages,
  totalRecords,
  onPageChange,
  itemsPerPage = 10,
  onItemsPerPageChange,
  isTable = false,
}) => {
  if (totalRecords === 0) return null;

  const getPageNumbers = () => {
    const delta = 1;
    const range = [];
    const rangeWithDots = [];

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= currentPage - delta && i <= currentPage + delta)
      ) {
        range.push(i);
      }
    }

    let l;
    for (let i of range) {
      if (l) {
        if (i - l === 2) {
          rangeWithDots.push(l + 1);
        } else if (i - l !== 1) {
          rangeWithDots.push("...");
        }
      }
      rangeWithDots.push(i);
      l = i;
    }

    return rangeWithDots;
  };

  const pages = getPageNumbers();

  return (
    <div
      className={`flex flex-row justify-between w-full items-center gap-[20px] 
        ${isTable ? "p-[10px]" : "p-[20px]"} 
        bg-white rounded-[20px] mt-[10px] border border-border-color flex-wrap`}
    >
      <Button className="whitespace-nowrap">
        Total: <span className="font-semibold">{totalRecords}</span>
      </Button>

      {/* Page size selector */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-text-secondary">Rows per page:</span>
        <select
          value={itemsPerPage}
          onChange={(e) =>
            onItemsPerPageChange && onItemsPerPageChange(Number(e.target.value))
          }
          className="border border-border-color rounded-[8px] px-2 py-1 text-sm bg-white"
        >
          {[5,10, 20, 30, 40, 50].map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>

      <div className="flex justify-center items-center gap-2 flex-wrap">
        {/* PREV BUTTON */}
        <Button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="disabled:opacity-50 px-3 py-1"
        >
          Prev
        </Button>

        {/* PAGE NUMBERS */}
        {pages.map((num, index) =>
          num === "..." ? (
            <span key={`dots-${index}`} className="px-2 text-gray-500">
              ...
            </span>
          ) : (
            <Button
              key={num}
              onClick={() => onPageChange(num)}
              className={`min-w-[32px] h-[32px] flex items-center justify-center rounded px-2 ${
                num === currentPage
                  ? "bg-primary text-white font-bold shadow-md"
                  : "bg-gray-100 hover:bg-gray-200 text-text-secondary"
              }`}
            >
              {num}
            </Button>
          )
        )}

        {/* NEXT BUTTON */}
        <Button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="disabled:opacity-50 px-3 py-1"
        >
          Next
        </Button>
      </div>
    </div>
  );
};

export { Pagination, Pagination as TablePagination };
