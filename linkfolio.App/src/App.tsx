import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import "./App.css";
import { DashboardPage, SettingsPage } from "./components/Layout1";
import ProtectedRoute from "./components/Auths/ProtectedRoute";
import HomePage from "./components/Pages/Home";
import MainLayout from "./components/Layouts/MainLayout";

function App() {
  return (
    <>

      {/* <BrowserRouter> */}
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          /*Protected route*/
          <Route
            path="/app"
            element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="overview" replace />} />
            <Route path="overview" element={<DashboardPage />} />
            <Route path="positions" element={<SettingsPage />} />
          </Route>
        </Routes>
      </Router>
      {/* </BrowserRouter> */}
    </>
  );
}

export default App;
