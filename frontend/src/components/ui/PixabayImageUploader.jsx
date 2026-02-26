import { useEffect, useState } from "react";
import axiosInstance from "../../utils/axiosInstance";
import { useDebounce } from "use-debounce";
import Loader from "../minorComponent/Loader";

const PixabayImageUploader = ({ setSelectedImage = () => { } }) => {
  const [images, setImages] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [term] = useDebounce(searchTerm, 500);
  const [loading, setLoading] = useState(false);

  const fetchPixaBaySampleImages = async (query = "hotel") => {
    setLoading(true);
    try {
      const { status, data } = await axiosInstance.get(
        `/pixabay/get?q=${query}`
      );
      if (status !== 200) {
        throw new Error("Failed to get sample images");
      }
      setImages(data.hits || []);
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
    fetchPixaBaySampleImages(term);
  }, [term]);
  return (
    <div className="min-h-screen min-w-[50%] p-10 border border-slate-800 bg-white">
      <input
        type="text"
        placeholder="search images..."
        className="w-[100%] p-2 mt-2 mb-2 border"
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      {loading ? (
        <Loader />
      ) : images.length > 0 ? (
        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {images.map(({ previewURL, id }) => (
            <ImageCard
              onSelect={() => setSelectedImage(previewURL)}
              key={id}
              previewURL={previewURL}
            />
          ))}
        </ul>
      ) : (
        <div className="text-center">No images found in our database.</div>
      )}
    </div>
  );
};

export default PixabayImageUploader;

const ImageCard = ({ previewURL, onSelect }) => {
  if (!previewURL) return null;
  return (
    <li className="cursor-pointer" onClick={() => onSelect()}>
      <img
        src={previewURL}
        alt="image"
        className="aspect-square rounded-2xl hover:opacity-80"
        width={150}
        height={150}
      />
    </li>
  );
};
