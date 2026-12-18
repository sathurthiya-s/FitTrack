import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Workouts from "./pages/Workouts";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import { Navigate } from "react-router-dom";

import Goals from "./pages/Goals";
import Reports from "./pages/Reports";
import Notifications from "./pages/Notifications";
import WorkoutPlans from "./pages/WorkoutPlans";
import ExerciseLibrary from "./pages/ExerciseLibrary";
import ProgressComparison from "./pages/ProgressComparison";
import StreakTracker from "./pages/StreakTracker";
import Nutrition from "./pages/Nutrition";
import Water from "./pages/Water";
import Reminders from "./pages/Reminders";
import GoogleFit from "./pages/GoogleFit";
import DietPlans from "./pages/DietPlans";
import DietPlanDetails from "./pages/DietPlanDetails";
import Meals from "./pages/Meals";
import Subscriptions from "./pages/Subscriptions";
import Consultations from "./pages/Consultations";
import Nutritionists from "./pages/Nutritionists";
import DietRecommendations from "./pages/DietRecommendations";
import Doctors from "./pages/Doctors";
import DoctorProfile from "./pages/DoctorProfile";
import Appointments from "./pages/Appointments";


function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* MODULE 1 */}
   <Route
  path="/"
  element={
    localStorage.getItem("token")
      ? <Navigate to="/dashboard" />
      : <Navigate to="/login" />
  }
/>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* MODULE 2 */}
        <Route
          path="/workouts"
          element={
            <ProtectedRoute>
              <Workouts />
            </ProtectedRoute>
          }
        />
        <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>

<Route path="/goals" element={<Goals />} />
<Route path="/reports" element={<Reports />} />
<Route path="/notifications" element={<Notifications />} />
<Route path="/workout-plans" element={<WorkoutPlans />} />
<Route path="/exercises" element={<ExerciseLibrary />} />
<Route path="/progress" element={<ProgressComparison/>} />
<Route path="/streak" element={<StreakTracker/>} />
<Route path="/nutrition" element={<Nutrition />} />
<Route path="/water" element={<Water />} />
<Route path="/reminders" element={<Reminders />} />
<Route path="/google-fit" element={<GoogleFit/>} />
<Route path="/diet-plans" element={<DietPlans />} />
<Route path="/diet-plans/:id" element={<DietPlanDetails/>} />
<Route path="/meals" element={<Meals />} />
<Route path="/subscriptions" element={<Subscriptions />} />
<Route path="/nutritionists" element={<Nutritionists />} />
<Route path="/consultations" element={<Consultations />} />
<Route path="/diet-recommendations" element={<DietRecommendations />} />
<Route path="/doctors" element={<Doctors />} />
<Route path="/doctor/:id" element={<DoctorProfile />} />
<Route path="/appointments" element={<Appointments />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;