export const log = {
  error(message: string) {
    // eslint-disable-next-line no-console
    console.log('❌ error：', message);
  },
  success(message: string) {
    // eslint-disable-next-line no-console
    console.log('✅ success：', message);
  },
  warn(message: string) {
    // eslint-disable-next-line no-console
    console.log('⚠️ warn：', message);
  }
};
