// src/api.js
// Replace this with your exact API Gateway URL (make sure there is NO trailing slash at the end)
const API_URL = "https://u4k1myye5h.execute-api.ap-southeast-2.amazonaws.com/default";

export const fetchLiveNews = async () => {
    const response = await fetch(`${API_URL}/api/clusters`);
    if (!response.ok) {
        throw new Error("Failed to fetch news");
    }
    return response.json();
};