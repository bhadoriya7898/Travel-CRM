// /* eslint-disable react-hooks/rules-of-hooks */
// import { useState, useMemo } from "react";

// export default function usePagination(data = [], itemsPerPage = 10) {
//   const [currentPage, setCurrentPage] = useState(1);
//   const totalPages = Math.ceil(data.length / itemsPerPage);

//   const currentData = useMemo(() => {
//     const start = (currentPage - 1) * itemsPerPage;
//     return data?.slice(start, start + itemsPerPage);
//   }, [data, currentPage, itemsPerPage]);

//   const goToPage = (page) => {
//     if (page < 1 || page > totalPages) return;
//     setCurrentPage(page);
//   };

//   return { currentPage, totalPages, currentData, goToPage };
// }

// hooks/usePagination.js
/* eslint-disable react-hooks/rules-of-hooks */
import { useState, useMemo } from "react";

export default function usePagination(data = [], initialItemsPerPage = 10) {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(initialItemsPerPage);

  const totalPages = Math.ceil(data.length / itemsPerPage) || 1;

  const currentData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return data?.slice(start, start + itemsPerPage);
  }, [data, currentPage, itemsPerPage]);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const changeItemsPerPage = (value) => {
    const size = Number(value) || 10;
    setItemsPerPage(size);
    setCurrentPage(1);
  };

  return {
    currentPage,
    totalPages,
    currentData,
    goToPage,
    itemsPerPage,
    changeItemsPerPage,
    totalRecords: data.length,
  };
}
