import api from "../api"; // we will fix this below

export const addMeal = (data) => api.post("/meals/", data);
export const getTodayMeals = () => api.get("/meals/today");
export const getSummary = () => api.get("/meals/summary");