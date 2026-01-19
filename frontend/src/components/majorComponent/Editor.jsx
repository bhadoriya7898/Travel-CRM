// import { Controller } from "react-hook-form";
// // import ReactQuill from "react-quill";
// // import "react-quill/dist/quill.snow.css";
// import ReactQuill from "react-quill-new"; // ← changed
// import "react-quill-new/dist/quill.snow.css"; // ← changed

// const Editor = ({ value, title, id, control }) => {
//   const modules = {
//     toolbar: [
//       [{ header: [1, 2, 3, false] }],
//       ["bold", "italic", "underline", "strike"],
//       [{ list: "ordered" }, { list: "bullet" }],
//       [{ align: [] }],
//       ["link", "image"],
//       ["clean"],
//     ],
//   };
//   return (
//     <div className="flex flex-col gap-[10px] rounded-[20px] h-auto">
//       <h1 className="font-semibold">{title}</h1>
//       <Controller
//         name={id}
//         control={control}
//         defaultValue={value}
//         render={({ field }) => (
//           <ReactQuill
//             {...field}
//             modules={modules}
//             theme="snow"
//             placeholder="Write something awesome..."
//             className=" [&_.ql-toolbar]:rounded-t-[20px]
//     [&_.ql-container]:rounded-b-[20px]
//     [&_.ql-toolbar]:border
//     [&_.ql-container]:border
//     [&_.ql-editor]:min-h-[200px]"
//           />
//         )}
//       />
//     </div>
//   );
// };

// export default Editor;

import { Controller } from "react-hook-form";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

const Editor = ({ value, title, id, control }) => {
  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      [{ align: [] }],
      // NEW: color & background
      [{ color: [] }, { background: [] }],
      ["link", "image"],
      ["clean"],
    ],
  };

  // Optional: restrict formats so Quill keeps color & background
  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "list",
    "align",
    "color",
    "background",
    "link",
    "image",
  ]; // [web:66][web:71]

  return (
    <div className="flex flex-col gap-[10px] rounded-[20px] h-auto">
      <h1 className="font-semibold">{title}</h1>
      <Controller
        name={id}
        control={control}
        defaultValue={value}
        render={({ field }) => (
          <ReactQuill
            {...field}
            modules={modules}
            formats={formats}
            theme="snow"
            placeholder="Write something awesome..."
            className="
              [&_.ql-toolbar]:rounded-t-[20px] 
              [&_.ql-container]:rounded-b-[20px] 
              [&_.ql-toolbar]:border 
              [&_.ql-container]:border 
              [&_.ql-editor]:min-h-[200px]
            "
          />
        )}
      />
    </div>
  );
};

export default Editor;
