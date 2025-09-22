import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="d-flex vh-100">
      <Sidebar />

      {/* Main content */}
      <div
        className="flex-grow-1 px-3"
        style={{ backgroundColor: "#f0f7ffff", overflowY: "auto" }}
      >
        <Header />
        <div>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
