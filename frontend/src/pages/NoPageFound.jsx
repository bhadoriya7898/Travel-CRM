import { Link } from "react-router-dom";

const NoPageFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#4e2fbd] via-[#673ee2] to-[#9b7dff] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center bg-white/10 border border-white/20 rounded-3xl shadow-2xl px-8 py-10 backdrop-blur-lg">
        <p className="text-sm uppercase tracking-[0.25em] text-white/80 mb-3">
          Error
        </p>

        <h1 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-white via-slate-100 to-white/80 bg-clip-text text-transparent mb-3">
          404
        </h1>

        <p className="text-lg md:text-xl font-bold text-white mb-2">
          Page not found
        </p>
        <p className="text-sm md:text-base text-white/80 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#673ee2] shadow-lg shadow-white/30 hover:bg-white/90 hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Go back home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NoPageFound;
