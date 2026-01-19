import { cssTransition, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Toast = () => {
  const fade = cssTransition({
    enter: "animate__animated animate__fadeInDown",
    exit: "animate__animated animate__fadeOutDown",
  });

  return (
    <ToastContainer
      position="top-center"
      autoClose={3000}
      pauseOnFocusLoss={false}
      pauseOnHover={false}
      transition={fade}
      hideProgressBar={false}
      newestOnTop
      closeOnClick
      draggable={false}
      style={{
        zIndex: 99999,
        paddingTop: "16px",
      }}
      toastStyle={{
        background: "#ffffff",
        color: "#111827",
        borderRadius: "12px",
        border: "1px solid rgba(103, 62, 226, 0.15)",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.08)",
        padding: "12px 16px",
        fontSize: "14px",
        display: "flex",
        alignItems: "center",
        gap: "8px",
      }}
      bodyStyle={{
        margin: 0,
        display: "flex",
        alignItems: "center",
        gap: "8px",
      }}
      progressStyle={{
        height: "3px",
        borderRadius: "9999px",
        background: "#673ee2",
        color: "#673ee2",
      }}
    />
  );
};

export default Toast;
