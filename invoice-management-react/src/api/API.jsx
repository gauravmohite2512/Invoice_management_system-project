const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8020/api/";
const downloadBaseUrl =
  import.meta.env.VITE_DOWNLOAD_BASE_URL || "http://127.0.0.1:8020/download/";

export const baseUrl = apiBaseUrl.endsWith("/") ? apiBaseUrl : `${apiBaseUrl}/`;
export const baseDownload = downloadBaseUrl.endsWith("/")
  ? downloadBaseUrl
  : `${downloadBaseUrl}/`;
