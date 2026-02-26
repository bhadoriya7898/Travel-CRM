import { useEffect, useState } from "react";
import ModalContainer from "../ui/ModalContainer";
import Button from "../ui/Button";
import axiosInstance from "../../utils/axiosInstance";
import { useDebounce } from "use-debounce";
import Loader from "./Loader";
import { FaSearch } from "react-icons/fa";
import { LuImageUp } from "react-icons/lu";
import { getFileNameFromUrl, urlToFile } from "../../utils/urlToFile.utils";

const MediaLibrary = ({ onClose, onSelectFile, multiple }) => {
  const [upload, setUpload] = useState(false);

  // Pixabay & upload states
  const [images, setImages] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [term] = useDebounce(searchTerm, 500);
  const [loading, setLoading] = useState(false);

  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]); // can be 1 or many depending on prop

  // 🔹 Fetch Pixabay images
  const fetchPixaBaySampleImages = async (query = "hotel") => {
    setLoading(true);
    try {
      const { status, data } = await axiosInstance.get(
        `/pixabay/get?q=${query}`
      );
      if (status !== 200) throw new Error("Failed to get sample images");
      setImages(data.hits || []);
      console.log(data.hits || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPixaBaySampleImages();
  }, []);

  useEffect(() => {
    if (term.trim()) fetchPixaBaySampleImages(term);
  }, [term]);

  // 🟢 Handle selection (Pixabay or local)
  const toggleFileSelection = (file) => {
    if (multiple) {
      setSelectedFiles((prev) => {
        const exists = prev.find(
          (f) => f.name === file.name && f.size === file.size
        );
        return exists ? prev.filter((f) => f !== exists) : [...prev, file];
      });
    } else {
      setSelectedFiles([file]); // replace previous
    }
  };

  // 🟢 Convert Pixabay URL to File
  const handlePixabaySelect = async (url) => {
    const fileObj = await urlToFile(url);
    toggleFileSelection(fileObj);
  };

  // 🟢 Handle local file upload
  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    const newUploads = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setUploadedFiles((prev) =>
      multiple ? [...prev, ...newUploads] : newUploads
    );
  };

  // 🟢 Confirm & close modal

  const handleConfirmSelection = () => {
    console.log(selectedFiles);
    onSelectFile(selectedFiles);
    onClose();
  };

  return (
    <ModalContainer id="mediaLibrary">
      <div className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[30px]">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="font-outfit font-bold text-[28px]">Media Library</h1>
          <Button onClick={onClose}>X</Button>
        </div>

        {/* Tabs */}
        <div className="flex w-full justify-between">
          <span
            onClick={() => setUpload(false)}
            className={`w-[45%] p-[10px] rounded-[10px] text-center cursor-pointer flex items-center justify-center gap-[10px] ${!upload ? "bg-primary text-white" : "bg-secondary"
              }`}
          >
            <FaSearch /> Search
          </span>
          <span
            onClick={() => setUpload(true)}
            className={`w-[45%] p-[10px] rounded-[10px] text-center cursor-pointer flex items-center justify-center gap-[10px] ${upload ? "bg-primary text-white" : "bg-secondary"
              }`}
          >
            <LuImageUp />
            My Upload
          </span>
        </div>
        <div className="flex justify-between items-center">
          {/* Show count on the left */}
          <p className="text-sm text-gray-600">
            {selectedFiles?.length
              ? `${selectedFiles.length} ${selectedFiles.length > 1 ? "images" : "image"
              } selected`
              : "No images selected"}
          </p>

          {/* Action button on the right */}
          <Button
            className="bg-primary text-white"
            onClick={handleConfirmSelection}
          >
            {multiple ? "Add Selected Images" : "Select Image"}
          </Button>
        </div>
        {/* Content */}
        {!upload ? (
          <div>
            <input
              type="text"
              placeholder="Search images..."
              className="w-full p-2 border rounded-[10px]"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {loading ? (
              <Loader />
            ) : (
              <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-3">
                {images?.map(({ previewURL, id }) => (
                  <ImageCard
                    key={id}
                    previewURL={previewURL}
                    selected={selectedFiles.some(
                      (f) => f.name === getFileNameFromUrl(previewURL)
                    )}
                    onSelect={() => handlePixabaySelect(previewURL)}
                  />
                ))}
              </ul>
            )}
          </div>
        ) : (
          <div>
            <input
              type="file"
              multiple={multiple}
              className="block w-full border p-2 rounded-[10px]"
              onChange={handleFileUpload}
            />
            {uploadedFiles.length > 0 && (
              <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-3">
                {uploadedFiles.map(({ file, preview }, index) => (
                  <ImageCard
                    key={index}
                    previewURL={preview}
                    selected={selectedFiles.includes(file)}
                    onSelect={() => toggleFileSelection(file)}
                  />
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Confirm */}
        {/* <div className="flex justify-end">
          <Button onClick={handleConfirmSelection}>
            {multiple ? "Add Selected Images" : "Select Image"}
          </Button>
        </div> */}
      </div>
    </ModalContainer>
  );
};

const ImageCard = ({ previewURL, onSelect, selected }) => {
  return (
    <li
      className={`cursor-pointer rounded-[10px] overflow-hidden border-2 transition ${selected ? "border-primary scale-105" : "border-transparent"
        }`}
      onClick={onSelect}
    >
      <img
        src={previewURL}
        alt="img"
        className="aspect-square object-cover w-full"
      />
    </li>
  );
};

export default MediaLibrary;
