// import { Outlet } from "react-router-dom";
// import Header from "../components/header/Header";
// import SideNav from "../components/nav/SideNav";
// import { Suspense, useState } from "react";
// import Loader from "../components/minorComponent/Loader";
// import { useSelector } from "react-redux";

// const MainLayout = () => {
//   const [isMaximize, setMaximize] = useState(false);
//   const { isLoading } = useSelector((state) => state.loader);
//   // const [loader, setLoader] = useState(false);

//   return (
//     <div className="flex flex-col min-h-screen  max-w-[100vw]">
//       <Header toggleMaximize={() => setMaximize(!isMaximize)} />

//       <main className="w-full pt-[80px]">
//         <div className="flex flex-row w-full relative md:statis bg-[#F2F3F7]">
//           <SideNav
//             isMaximize={isMaximize}
//             toggleMaximize={() => setMaximize(!isMaximize)}
//           />

//           <div
//             className={`md:flex-1 f  min-h-screen p-[20px] flex-wrap w-full overflow-y-auto overflow-x-hidden   ${
//               isMaximize ? "md:ml-[300px]" : "md:ml-[70px]"
//             }  `}
//           >
//             <Suspense fallback={<Loader />}>
//               <Outlet />
//             </Suspense>
//             {/* {isLoading ? <Loader /> :<Outlet/>} */}
//           </div>
//         </div>

//         {/* <Outlet /> */}
//       </main>

//       {/* <Footer /> */}
//       {/* Footer */}
//     </div>
//   );
// };

// export default MainLayout;

import { Outlet } from "react-router-dom";
import Header from "../components/header/Header";
import SideNav from "../components/nav/SideNav";
import { Suspense, useState, useEffect, useRef } from "react";
import Loader from "../components/minorComponent/Loader";
import { useSelector } from "react-redux";
import axiosInstance from "../utils/axiosInstance";

const MainLayout = () => {
  const [isMaximize, setMaximize] = useState(false);
  const { isLoading } = useSelector((state) => state.loader);
  const [dueTasks, setDueTasks] = useState([]);
  const lastNotifiedTimeRef = useRef(null);
  
  // 1. Request Permission
  useEffect(() => {
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    const fetchDueTasks = async () => {
      try {
        const res = await axiosInstance.get("/dashboard/due-tasks");
        if (res.data?.success) {
          setDueTasks(res.data.followups || []);
        }
      } catch (error) {
        console.error("Failed to fetch due tasks", error);
      }
    };

    fetchDueTasks();
    const intervalId = setInterval(fetchDueTasks, 30 * 1000); // 30 seconds
    return () => clearInterval(intervalId);
  }, []);

  // 3. Check for Notifications
  useEffect(() => {
    const checkTasks = () => {
      if (dueTasks.length === 0) return;

      const now = new Date();
      const currentHours = String(now.getHours()).padStart(2, "0");
      const currentMinutes = String(now.getMinutes()).padStart(2, "0");
      const currentTime = `${currentHours}:${currentMinutes}`;
      
      dueTasks.forEach((task) => {
        if (task.time === currentTime) {
           if (lastNotifiedTimeRef.current === currentTime) return;
           
           try {
             new Notification("Task Reminder", {
               body: `Reminder: ${task.description || "You have a task due!"}`,
             });
           } catch (e) {
             console.error("Notification failed:", e);
           }
           lastNotifiedTimeRef.current = currentTime;
        }
      });
    };
    
    // Check every 5 seconds
    const intervalId = setInterval(checkTasks, 5 * 1000); 
    return () => clearInterval(intervalId);
  }, [dueTasks]);

  return (
    <div className="flex flex-col min-h-screen max-w-[100vw]">
      <Header toggleMaximize={() => setMaximize(!isMaximize)} />

      <main className="w-full pt-[80px]">
        <div className="flex flex-row w-full relative bg-[#F2F3F7]">
          <SideNav
            isMaximize={isMaximize}
            toggleMaximize={() => setMaximize(!isMaximize)}
          />
          <div
            className={`flex-1 min-h-screen lg:p-5 p-3 flex-wrap w-full overflow-y-auto overflow-x-hidden transition-all duration-300 ease-in-out ml-0 ${
              isMaximize ? "lg:ml-[280px]" : "lg:ml-[90px]"
            }
            `}
          >
            <Suspense fallback={<Loader />}>
              <Outlet />
            </Suspense>
            {isLoading && (
              <div className="fixed inset-0 z-[999] flex items-center justify-center bg-white/50">
                <Loader />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
