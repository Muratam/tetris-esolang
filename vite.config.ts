import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  // 公開のパス（https://sagisawa.0am.jp/tetris/）。配信するサーバーの設定と合わせる
  base: "/tetris/",
  plugins: [vue()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
