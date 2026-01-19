import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: [
      "https://travelcrm-0vyo.onrender.com",
      "cbfad6c90f9d.ngrok-free.app",
    ],
  },

  // optimizeDeps: {
  //   include: [
  //     "lexical",
  //     "@lexical/react",
  //     "@lexical/html"
  //   ]
  // },
  //  resolve: {
  //   conditions: ["default", "module", "import"],
  // },
});
