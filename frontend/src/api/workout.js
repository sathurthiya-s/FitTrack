import api from "../api";

export const createWorkout = (data) => {
  return api.post("/workouts/", data);
};