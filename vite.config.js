import { defineConfig } from "vite";

export default defineConfig({
  // 프록시 사용 안 함 (직접 API 호출)
  build: {
    rollupOptions: {
      input: {
        main: './index.html',
        basicInputs: './basicInputs.html',
        basicChatbot: './basicChatbot.html'
      }
    }
  }
});
