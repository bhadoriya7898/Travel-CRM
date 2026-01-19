// src/components/ui/ActionBar.jsx
import { LuFileDown, LuFileInput, LuFileOutput } from "react-icons/lu";
import Button from "../ui/Button";

const ImportExport = ({ onImportClick, downloadName, downloadSrc }) => {
  return (
    <div className="flex flex-wrap items-center justify-center lg:justify-between gap-4 p-4 rounded-2xl bg-primary/5 border border-primary/20">
      <Button
        className="flex items-center gap-2 border border-primary text-primary bg-white hover:bg-primary/5 px-5 py-2.5 font-medium transition-all duration-200"
        download={true}
      >
        <a
          className="flex flex-row items-center gap-[10px]"
          download={downloadName}
          href={downloadSrc}
        >
          <LuFileDown className="w-4 h-4" />
          Download Format
        </a>
      </Button>

      <Button
        onClick={onImportClick}
        className="flex items-center gap-2 border border-primary text-primary bg-white hover:bg-primary/5 px-5 py-2.5 font-medium transition-all duration-200"
      >
        <LuFileInput className="w-4 h-4" />
        Import File
      </Button>

      <Button className="flex items-center gap-2 border border-primary text-primary bg-white hover:bg-primary/5 px-5 py-2.5 font-medium transition-all duration-200">
        <LuFileOutput className="w-4 h-4" />
        Export Data
      </Button>
    </div>
  );
};

export default ImportExport;
