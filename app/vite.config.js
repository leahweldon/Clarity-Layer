import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
export default defineConfig({
 // Relative asset paths so the build works under /Clarity-Layer/ on GitHub Pages
    base: "./",
    plugins: [react(), tsconfigPaths()],
    resolve: {
        dedupe: ["react", "react-dom"],
    },
});
