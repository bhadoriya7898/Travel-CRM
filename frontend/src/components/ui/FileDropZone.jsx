import React, { useState } from "react";
import { useDropzone } from "react-dropzone";
import { LuFileDown } from "react-icons/lu"; // file icon

const FileDropZone = ({
  label = "Import Excel*",
  name = "file",
  onFilesSelected,
}) => {
  const [files, setFiles] = useState([]);

  const { getRootProps, getInputProps } = useDropzone({
    multiple: false, // single file (Excel)
    accept: {
      "application/vnd.ms-excel": [], // .xls
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [], // .xlsx
    },
    onDrop: (acceptedFiles) => {
      setFiles(acceptedFiles);
      if (onFilesSelected) onFilesSelected(acceptedFiles);
    },
  });

  return (
    <div className="w-full">
      {/* Label */}
      <label className="block mb-2 text-gray-700 font-medium">{label}</label>

      {/* Drop Zone */}
      <div
        {...getRootProps()}
        className="flex flex-col items-center justify-center p-8 rounded-lg border border-gray-300 bg-purple-50 cursor-pointer hover:bg-purple-100 transition"
      >
        <input {...getInputProps()} name={name} />

        {/* Icon */}
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-purple-600 text-white mb-3">
          <LuFileDown size={24} />
        </div>

        {/* Text */}
        <p className="text-sm">
          <span className="text-purple-600 font-medium">Click to upload</span> or drag and drop
        </p>

        {/* File preview */}
        {files.length > 0 && (
          <div className="mt-3 text-sm text-gray-600">
            {files[0].name}
          </div>
        )}
      </div>
    </div>
  );
};

export default FileDropZone;
