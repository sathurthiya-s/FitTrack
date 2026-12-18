import api from "../api";

export const addWater = (data) => api.post("/water/", data);
export const getTodayWater = () => api.get("/water/today");