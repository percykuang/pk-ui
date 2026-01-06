export const log = {
  error(message: string) {
    console.log("❌ error：", message);
  },
  success(message: string) {
    console.log("✅ success：", message);
  },
  warn(message: string) {
    console.log("⚠️ warn：", message);
  },
};
