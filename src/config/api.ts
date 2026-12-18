export const apiConfig = {
  diseaseBaseUrl: (process.env.EXPO_PUBLIC_DISEASE_API_BASE_URL || process.env.EXPO_PUBLIC_API_BASE_URL || '').replace(/\/$/, ''),
  yieldBaseUrl: (process.env.EXPO_PUBLIC_YIELD_API_BASE_URL || '').replace(/\/$/, ''),
  authBaseUrl: (process.env.EXPO_PUBLIC_AUTH_API_BASE_URL || '').replace(/\/$/, ''),
  historyBaseUrl: (process.env.EXPO_PUBLIC_HISTORY_API_BASE_URL || '').replace(/\/$/, ''),
};
