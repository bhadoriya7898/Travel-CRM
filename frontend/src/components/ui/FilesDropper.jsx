import React, { useState, useRef, useEffect } from "react";
import MediaLibrary from "../minorComponent/MediaLibrary";
import Button from "./Button";

const FileDropper = ({
  id = "image",
  label = "Upload File",
  multiple = false,
  accept = "",
  name = "image",
  setValue,
  // react-hook-form register
}) => {
  // const [files, setFiles] = useState([]);
  const fileInputRef = useRef(null);
  const [files, setFiles] = useState([]);

  const [mediaLibrary, setMediaLibrary] = useState(false);

  const onSelectFile = (file) => {
    const selected = Array.from(file); // ✅ convert FileList → Array
    if (multiple) {
      // append new files to existing ones
      setFiles((prev) => (prev ? [...prev, ...selected] : [...selected]));
    } else {
      setFiles(selected[0]);
    }
  };

  const onInputChange = (e) => {
    const selected = Array.from(e.target.files); // ✅ convert FileList → Array
    if (multiple) {
      // append new files to existing ones

      setFiles((prev) => [...prev, ...selected]);
    } else {
      setFiles(selected[0]);
    }

    // ✅ reset input to allow same file reupload
    e.target.value = "";
  };

  const handleRemove = (index) => {
    if (multiple) {
      const updated = [...files];
      updated.splice(index, 1);
      setFiles(updated.length > 0 ? updated : null);
    } else {
      setFiles([]);
    }

    // ✅ Also clear the actual input element
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  useEffect(() => {
    setValue(name, files);
  }, [files, name, setValue]);
  return (
    <div className="relative bg-white p-4 border border-gray-300 rounded-[12px]">
      {label && (
        <span className="absolute -top-3 left-4 bg-white px-2 text-sm font-medium text-gray-600">
          {label}
        </span>
      )}

      <div
        className="rounded-xl p-6 bg-primary/10 text-center cursor-pointer"
      // onClick={() => fileInputRef.current && fileInputRef.current.click()} // ✅ safe check
      // onDragOver={(e) => e.preventDefault()}
      // onDrop={onDrop}
      >
        {/* Hidden input */}
        <input
          type="file"
          accept={accept}
          multiple={multiple}
          name={id}
          id={id}
          onChange={onInputChange}
          className="hidden"
          ref={(el) => {
            fileInputRef.current = el; // keep our ref
          }}
        />

        <div className="flex flex-col items-center space-y-3">
          <div className="text-4xl text-green-500">📂</div>

          <p className="text-sm text-gray-500">
            Upload files from your device or choose from library
          </p>

          <Button
            className="bg-primary text-white"
            type="button"
            onClick={() => setMediaLibrary(true)}
          >
            Open Media Library{" "}
          </Button>
          <p className="text-xs text-gray-400 mt-1">
            Supported: {accept || "images, pdf, docs"} •{" "}
            {multiple ? "Multiple allowed" : "Single file"}
          </p>
        </div>

        {/* ✅ Image Preview Section */}
        {files && (
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {Array.isArray(files) ? (
              files.map((f, index) => (
                <div
                  key={index}
                  className="relative border rounded-lg overflow-hidden group"
                >
                  <img
                    src={URL.createObjectURL(f)}
                    alt={f.name}
                    className="w-full h-32 object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemove(index)}
                    className="absolute top-1 right-1 bg-black/60 text-white text-xs rounded-full px-2 py-1 opacity-0 group-hover:opacity-100 transition"
                  >
                    ✕
                  </button>
                </div>
              ))
            ) : (
              <div className="relative border rounded-lg overflow-hidden group">
                <img
                  src={URL.createObjectURL(files)}
                  alt={files.name}
                  className="w-full h-32 object-cover"
                />
                <button
                  type="button"
                  onClick={() => {
                    setFiles([]);
                    fileInputRef.current.value = null;
                  }}
                  className="absolute top-1 right-1 bg-black/60 text-white text-xs rounded-full px-2 py-1 opacity-0 group-hover:opacity-100 transition"
                >
                  ✕
                </button>
              </div>
            )}
          </div>
        )}
      </div>
      {mediaLibrary && (
        <MediaLibrary
          onInputImage={onInputChange}
          onSelectFile={onSelectFile}
          onClose={() => setMediaLibrary(false)}
          multiple={multiple}
        />
      )}
    </div>
  );
};

export default FileDropper;
